// components/dashboard/Sidebar.tsx
"use client";
import Link from "next/link";

export default function Sidebar({ session }: any) {
  return (
    <nav className="p-6">
      <div className="mb-6">
        <div className="text-sm text-gray-500">Account</div>
        <div className="font-semibold mt-2">{session?.user?.name ?? session?.user?.email}</div>
      </div>

      <ul className="space-y-3">
        <li><Link href="/dashboard" className="block py-2 px-3 rounded hover:bg-gray-100">Overview</Link></li>
        <li><Link href="/dashboard/orders" className="block py-2 px-3 rounded hover:bg-gray-100">Orders</Link></li>
        <li><Link href="/dashboard/billing" className="block py-2 px-3 rounded hover:bg-gray-100">Billing</Link></li>
        <li><Link href="/dashboard/settings" className="block py-2 px-3 rounded hover:bg-gray-100">Settings</Link></li>
      </ul>
    </nav>
  );
}
