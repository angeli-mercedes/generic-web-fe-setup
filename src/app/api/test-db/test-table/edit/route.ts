import { NextRequest, NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function PUT(req: NextRequest) {
  try {
    const { id, name } = await req.json();

    const connection = await mysql.createConnection({
      host: process.env.DB_HOST!,
      user: process.env.DB_USER!,
      password: process.env.DB_PASSWORD!,
      database: process.env.DB_NAME!,
      port: Number(process.env.DB_PORT),
    });

    await connection.execute("UPDATE test_table SET name = ? WHERE id = ?", [
      name,
      id,
    ]);

    await connection.end();

    return NextResponse.json({
      success: true,
      message: "✅ Row updated successfully.",
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message });
  }
}
