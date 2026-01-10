"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaCheck } from "react-icons/fa";

export default function Home() {
  const [studentNumber, setStudentNumber] = useState("");
  const router = useRouter();

  const handleCheckIn = async () => {
    if (!studentNumber) return;

    const res = await fetch("/api/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student_number: studentNumber }),
    });

    if (res.status === 404) {
      router.push("/verification"); // go to invalid student page
    } else {
      alert("Attendance recorded!");
      setStudentNumber("");
    }
  };

  return (
    <div className="w-full h-screen relative text-black">
      {/* Logo */}
      <div className="flex justify-center mt-20">
        <Image
          src="/images/cvsu_logo.png"
          alt="CVSU Logo"
          width={200}
          height={200}
          className="rounded-lg"
        />
      </div>

      {/* Input & Button */}
      <div className="flex justify-center mt-6">
        <input
          type="text"
          placeholder="Student Number"
          value={studentNumber}
          onChange={(e) => setStudentNumber(e.target.value)}
          className="px-4 py-2 text-center rounded-l-lg border border-gray-300 focus:outline-none focus:ring-1"
        />
        <button
          onClick={handleCheckIn}
          className="bg-gray-600 text-white px-4 py-2 rounded-r-lg hover:bg-gray-700"
        >
          <FaCheck />
        </button>
      </div>
    </div>
  );
}
