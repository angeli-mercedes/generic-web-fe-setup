import { NextResponse } from "next/server";
import mysql, { RowDataPacket } from "mysql2/promise";

type TestTableRow = RowDataPacket & {
  id: number;
  name: string;
  created_at: string;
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

    const [rows] = await connection.execute<TestTableRow[]>(
      "SELECT * FROM test_table ORDER BY id DESC"
    );

    await connection.end();

    return NextResponse.json({
      success: true,
      data: rows,
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: "Failed to retrieve rows.",
      error: error.message,
    });
  }
}
