import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

// GET: List all attendance
export async function GET() {
  const [rows] = await db.query(
    `SELECT a.attendance_id, a.created_at, s.first_name, s.last_name, s.student_number
     FROM attendance a
     JOIN students s ON a.student_number = s.student_number`
  );
  return NextResponse.json(rows);
}

// POST: Log attendance
export async function POST(req: NextRequest) {
  const { student_number } = await req.json();

  // Verify student exists
  const [students] = await db.query(
    "SELECT * FROM students WHERE student_number=?",
    [student_number]
  );

  if ((students as any[]).length === 0) {
    return NextResponse.json({ message: "Student not found" }, { status: 404 });
  }

  const student = (students as any[])[0];

  // Insert into attendance
  const [result] = await db.query(
    "INSERT INTO attendance (student_number, first_name, last_name, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())",
    [student_number, student.first_name, student.last_name]
  );

  return NextResponse.json({ message: "Attendance recorded", result });
}
