// components/dashboard/Header.tsx
"use client";
import { signOut } from "next-auth/react";

export default function Header({ session }: any) {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <div className="text-indigo-600 font-bold text-lg">IamAIgent</div>
        <div className="text-gray-500">Dashboard</div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-700">Hi, {session?.user?.name ?? session?.user?.email}</div>
        <button onClick={() => signOut()} className="px-3 py-1 border rounded text-sm">Sign out</button>
      </div>
    </header>
  );
}
