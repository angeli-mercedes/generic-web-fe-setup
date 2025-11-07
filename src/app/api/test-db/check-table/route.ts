import { NextResponse } from "next/server";
import mysql, { RowDataPacket } from "mysql2/promise";

type TableCheckResult = RowDataPacket & { count: number };

export async function GET() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST!,
      user: process.env.DB_USER!,
      password: process.env.DB_PASSWORD!,
      database: process.env.DB_NAME!,
      port: Number(process.env.DB_PORT),
    });

    const [rows] = await connection.execute<TableCheckResult[]>(
      `SELECT COUNT(*) AS count 
       FROM information_schema.tables 
       WHERE table_schema = ? AND table_name = ?`,
      [process.env.DB_NAME, "test_table"]
    );

    await connection.end();

    const exists = rows[0]?.count > 0;

    return NextResponse.json({
      success: true,
      exists,
      message: exists ? "test_table exists ✅" : "test_table does not exist ❌",
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}
