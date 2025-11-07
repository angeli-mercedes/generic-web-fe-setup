import { NextRequest, NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();

    const connection = await mysql.createConnection({
      host: process.env.DB_HOST!,
      user: process.env.DB_USER!,
      password: process.env.DB_PASSWORD!,
      database: process.env.DB_NAME!,
      port: Number(process.env.DB_PORT),
    });

    await connection.execute("DELETE FROM test_table WHERE id = ?", [id]);

    await connection.end();

    return NextResponse.json({
      success: true,
      message: "✅ Row deleted successfully.",
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message });
  }
}
