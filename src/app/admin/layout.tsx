import Link from "next/link";
import { BsFillPersonFill } from "react-icons/bs";
import { PiNotebookFill } from "react-icons/pi";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="border border-black min-h-screen flex flex-col text-black">
      {/* Header */}
      <header className="border-b border-black p-4 text-center font-semibold">
        Admin Panel
      </header>

      {/* Body: Sidebar + Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-1/4 border-r border-black">
          <div className="border-b border-black p-2 text-center font-medium">
            Navigation
          </div>

          {/* Students */}
          <Link
            href="/admin/students"
            className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
          >
            <BsFillPersonFill size={20} />
            <span>Students</span>
          </Link>

          {/* Attendance */}
          <Link
            href="/admin/attendance"
            className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
          >
            <PiNotebookFill size={20} />
            <span>Attendance</span>
          </Link>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="border-b border-black p-2 text-center font-medium">
            Content
          </div>

          <div className="p-4">{children}</div>
        </main>
      </div>
    </div>
  );
}
