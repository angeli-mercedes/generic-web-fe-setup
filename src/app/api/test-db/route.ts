import { NextRequest, NextResponse } from "next/server";
import mysql from "mysql2/promise"; // install this with: npm install mysql2

export async function GET(req: NextRequest) {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: Number(process.env.DB_PORT),
    });

    const [rows] = await connection.execute(`
  SELECT table_schema, table_name
  FROM information_schema.tables
  WHERE table_type = 'BASE TABLE'
  ORDER BY table_schema, table_name
`);

    const [db] = await connection.query("SELECT DATABASE() AS currentDb");

    const [date] = await connection.execute("SELECT NOW() AS currentTime");

    await connection.end();

    return NextResponse.json({
      success: true,
      message: "Connection successful!",
      data: {
        rows,
        db,
        date,
      },
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: "Connection failed.",
      error: error.message,
    });
  }
}
