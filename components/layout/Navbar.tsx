// src/components/layout/Navbar.tsx
"use client";

import { logoutStatic, UserSession } from "@/app/lib/auth";
import { useRouter } from "next/navigation";


export function Navbar({ user }: { user: UserSession }) {
  const router = useRouter();

  const handleLogout = () => {
    logoutStatic();
    router.replace("/login");
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
      <span className="text-sm text-slate-500">Inventory Management System</span>
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-slate-700">
          {user.username} ({user.role})
        </span>
        <button
          onClick={handleLogout}
          className="px-3 py-1.5 text-sm bg-red-50 text-red-600 hover:bg-red-100 rounded-md font-medium"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
