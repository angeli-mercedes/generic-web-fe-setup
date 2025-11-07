import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Converts a UTC date string or Date object to local time
 * @param utcDate - UTC date string (ISO format) or Date object
 * @param options - Intl.DateTimeFormatOptions for custom formatting
 * @returns Formatted local time string
 */
export function utcToLocalTime(
  utcDate: string | Date,
  options?: Intl.DateTimeFormatOptions
): string {
  // Ensure we parse as UTC if it's a string
  let date: Date;
  if (typeof utcDate === "string") {
    // Handle MySQL datetime format (YYYY-MM-DD HH:mm:ss) or ISO format
    let dateString = utcDate.trim();
    
    // If it's MySQL format without timezone, treat as UTC
    // MySQL DATETIME fields are returned as strings without timezone info
    // We need to explicitly mark them as UTC by adding 'Z'
    if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}/.test(dateString) && !dateString.endsWith("Z")) {
      // Replace space with T and add Z to indicate UTC
      dateString = dateString.replace(" ", "T") + "Z";
    } else if (!dateString.endsWith("Z") && dateString.includes("T")) {
      // If it has T but no Z, add Z to indicate UTC
      dateString = dateString + "Z";
    }
    
    // Create Date object - this will parse the UTC string correctly
    date = new Date(dateString);
  } else {
    date = utcDate;
  }
  
  // Verify the date is valid
  if (isNaN(date.getTime())) {
    console.warn("Invalid date provided to utcToLocalTime:", utcDate);
    return String(utcDate);
  }
  
  // TEMPORARY FIX: Add 8 hours to compensate for database being 8 hours behind
  // TODO: Fix database timezone issue and remove this offset
  const adjustedDate = new Date(date.getTime() + 8 * 60 * 60 * 1000);
  
  // Default options if none provided - format like "Nov 7, 2025, 11:06 AM"
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };

  const formatOptions = options || defaultOptions;
  
  // Use Intl.DateTimeFormat with undefined locale/timezone to use browser's settings
  // This will automatically use the user's browser timezone, not the server timezone
  // The Date object already contains the correct UTC timestamp, and Intl.DateTimeFormat
  // will convert it to the browser's local timezone
  return new Intl.DateTimeFormat(undefined, formatOptions).format(adjustedDate);
}
