import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

// GET: List all students
export async function GET() {
  const [rows] = await db.query("SELECT * FROM students");
  return NextResponse.json(rows);
}

// POST: Add new student
export async function POST(req: NextRequest) {
  const { first_name, last_name, student_number } = await req.json();
  const [result] = await db.query(
    "INSERT INTO students (first_name, last_name, student_number, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())",
    [first_name, last_name, student_number]
  );
  return NextResponse.json({ message: "Student added", result });
}

// PUT: Update student
export async function PUT(req: NextRequest) {
  const { student_id, first_name, last_name, student_number } = await req.json();
  const [result] = await db.query(
    "UPDATE students SET first_name=?, last_name=?, student_number=?, updated_at=NOW() WHERE student_id=?",
    [first_name, last_name, student_number, student_id]
  );
  return NextResponse.json({ message: "Student updated", result });
}

// DELETE: Delete student
export async function DELETE(req: NextRequest) {
  const { student_id } = await req.json();
  const [result] = await db.query(
    "DELETE FROM students WHERE student_id=?",
    [student_id]
  );
  return NextResponse.json({ message: "Student deleted", result });
}
