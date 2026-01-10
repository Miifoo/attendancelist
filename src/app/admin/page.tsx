"use client";

import { useState, useEffect } from "react";

interface Student {
  student_id: number;
  first_name: string;
  last_name: string;
  student_number: string;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [student_number, setStudentNumber] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const fetchStudents = async () => {
    const res = await fetch("/api/students");
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async () => {
    if (editId) {
      await fetch("/api/students", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ student_id: editId, first_name, last_name, student_number }),
      });
      setEditId(null);
    } else {
      await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ first_name, last_name, student_number }),
      });
    }
    setFirstName(""); setLastName(""); setStudentNumber("");
    fetchStudents();
  };

  const handleEdit = (s: Student) => {
    setEditId(s.student_id);
    setFirstName(s.first_name);
    setLastName(s.last_name);
    setStudentNumber(s.student_number);
  };

  const handleDelete = async (id: number) => {
    await fetch("/api/students", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student_id: id }),
    });
    fetchStudents();
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Manage Students</h2>

      <div className="flex gap-2 mb-4">
        <input value={first_name} onChange={e => setFirstName(e.target.value)} placeholder="First Name" className="border px-2 py-1"/>
        <input value={last_name} onChange={e => setLastName(e.target.value)} placeholder="Last Name" className="border px-2 py-1"/>
        <input value={student_number} onChange={e => setStudentNumber(e.target.value)} placeholder="Student Number" className="border px-2 py-1"/>
        <button onClick={handleSubmit} className="bg-blue-500 text-white px-3 py-1 rounded">
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <table className="border w-full text-left">
        <thead>
          <tr>
            <th className="border px-2">ID</th>
            <th className="border px-2">First Name</th>
            <th className="border px-2">Last Name</th>
            <th className="border px-2">Student Number</th>
            <th className="border px-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.student_id}>
              <td className="border px-2">{s.student_id}</td>
              <td className="border px-2">{s.first_name}</td>
              <td className="border px-2">{s.last_name}</td>
              <td className="border px-2">{s.student_number}</td>
              <td className="border px-2 flex gap-2">
                <button onClick={() => handleEdit(s)} className="bg-yellow-400 px-2 rounded">Edit</button>
                <button onClick={() => handleDelete(s.student_id)} className="bg-red-500 text-white px-2 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
