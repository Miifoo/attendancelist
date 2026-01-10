"use client";

import { useEffect, useState } from "react";

interface Attendance {
  attendance_id: number;
  first_name: string;
  last_name: string;
  student_number: string;
  created_at: string;
}

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<Attendance[]>([]);

  const fetchAttendance = async () => {
    const res = await fetch("/api/attendance");
    const data = await res.json();
    setAttendance(data);
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Attendance List</h2>
      <table className="border w-full text-left">
        <thead>
          <tr>
            <th className="border px-2">ID</th>
            <th className="border px-2">First Name</th>
            <th className="border px-2">Last Name</th>
            <th className="border px-2">Student Number</th>
            <th className="border px-2">Checked In At</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map(a => (
            <tr key={a.attendance_id}>
              <td className="border px-2">{a.attendance_id}</td>
              <td className="border px-2">{a.first_name}</td>
              <td className="border px-2">{a.last_name}</td>
              <td className="border px-2">{a.student_number}</td>
              <td className="border px-2">{new Date(a.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
