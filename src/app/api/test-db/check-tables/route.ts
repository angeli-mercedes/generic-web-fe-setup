import { NextResponse } from "next/server";
import mysql, { RowDataPacket } from "mysql2/promise";

type TableRow = RowDataPacket & {
  table_name: string;
};

export async function GET() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST!,
      user: process.env.DB_USER!,
      password: process.env.DB_PASSWORD!,
      database: process.env.DB_NAME!,
      port: Number(process.env.DB_PORT),
    });

    const [tables] = await connection.execute<TableRow[]>(
      `SELECT table_name FROM information_schema.tables 
       WHERE table_schema = ? 
       ORDER BY table_name ASC`,
      [process.env.DB_NAME]
    );

    await connection.end();

    return NextResponse.json({
      success: true,
      tables: tables.map((t) => t.table_name),
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: "Failed to fetch table list.",
      error: error.message,
    });
  }
}
