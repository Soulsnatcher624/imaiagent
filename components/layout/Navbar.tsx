"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-sm bg-white sticky top-0 z-50">
      <Link href="/" className="text-2xl font-bold text-indigo-600">
        IamAIgent
      </Link>
      <div className="flex gap-6 text-gray-700">
        <Link href="/pricing">Pricing</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/signin">Sign In</Link>
      </div>
    </nav>
  );
}
