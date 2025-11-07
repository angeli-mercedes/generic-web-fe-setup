import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

// Types
export type TestTableRow = {
  id: number;
  name: string;
  created_at: string;
};

export type ApiResponse<T = any> = {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  exists?: boolean;
  tables?: string[];
};

// Query Keys
export const TEST_DB_QUERY_KEYS = {
  testDb: ["test-db"],
  checkTable: ["test-db", "check-table"],
  checkTables: ["test-db", "check-tables"],
  testTable: ["test-db", "test-table"],
} as const;

// GET /api/test-db
export const useGetTestDb = () => {
  return useQuery<ApiResponse>({
    queryKey: TEST_DB_QUERY_KEYS.testDb,
    queryFn: async () => {
      const response = await axios.get<ApiResponse>("/api/test-db");
      return response.data;
    },
    enabled: false, // Only fetch on button click
  });
};

// GET /api/test-db/check-table
export const useCheckTable = () => {
  return useQuery<ApiResponse>({
    queryKey: TEST_DB_QUERY_KEYS.checkTable,
    queryFn: async () => {
      const response = await axios.get<ApiResponse>("/api/test-db/check-table");
      return response.data;
    },
    enabled: false, // Only fetch on button click
  });
};

// GET /api/test-db/check-tables
export const useCheckTables = () => {
  return useQuery<ApiResponse>({
    queryKey: TEST_DB_QUERY_KEYS.checkTables,
    queryFn: async () => {
      const response = await axios.get<ApiResponse>("/api/test-db/check-tables");
      return response.data;
    },
    enabled: false, // Only fetch on button click
  });
};

// GET /api/test-db/test-table
export const useGetTestTable = () => {
  return useQuery<ApiResponse<TestTableRow[]>>({
    queryKey: TEST_DB_QUERY_KEYS.testTable,
    queryFn: async () => {
      const response = await axios.get<ApiResponse<TestTableRow[]>>(
        "/api/test-db/test-table"
      );
      return response.data;
    },
  });
};

// POST /api/test-db/test-table/add
export const useAddTestTableRow = () => {
  const queryClient = useQueryClient();

  return useMutation<ApiResponse, Error, { name: string }>({
    mutationFn: async (data) => {
      const response = await axios.post<ApiResponse>(
        "/api/test-db/test-table/add",
        data
      );
      return response.data;
    },
    onSuccess: () => {
      // Refetch test table data after adding
      queryClient.invalidateQueries({
        queryKey: TEST_DB_QUERY_KEYS.testTable,
      });
    },
  });
};

// PUT /api/test-db/test-table/edit
export const useEditTestTableRow = () => {
  const queryClient = useQueryClient();

  return useMutation<ApiResponse, Error, { id: number; name: string }>({
    mutationFn: async (data) => {
      const response = await axios.put<ApiResponse>(
        "/api/test-db/test-table/edit",
        data
      );
      return response.data;
    },
    onSuccess: () => {
      // Refetch test table data after editing
      queryClient.invalidateQueries({
        queryKey: TEST_DB_QUERY_KEYS.testTable,
      });
    },
  });
};

// DELETE /api/test-db/test-table/delete
export const useDeleteTestTableRow = () => {
  const queryClient = useQueryClient();

  return useMutation<ApiResponse, Error, { id: number }>({
    mutationFn: async (data) => {
      const response = await axios.delete<ApiResponse>(
        "/api/test-db/test-table/delete",
        { data }
      );
      return response.data;
    },
    onSuccess: () => {
      // Refetch test table data after deleting
      queryClient.invalidateQueries({
        queryKey: TEST_DB_QUERY_KEYS.testTable,
      });
    },
  });
};

