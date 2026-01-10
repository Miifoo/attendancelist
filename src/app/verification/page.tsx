"use client";

import { useRouter } from "next/navigation";

export default function VerificationPage() {
  const router = useRouter();

  return (
    <main className="flex h-[160px] text-[14px] text-black/60 justify-center mt-4 absolute top-50 bottom-50 right-50 left-50">
      <div className="w-80 rounded-xl bg-white p-6 text-center shadow-lg">
        <h2 className="mb-2 text-xl font-semibold text-gray-800">
          Invalid Student Number
        </h2>
        <p className="mb-4 text-gray-600">
          Make sure you are enrolled by Admin
        </p>
        <button
          className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          onClick={() => router.push("/")}
        >
          Try again
        </button>
      </div>
    </main>
  );
}
