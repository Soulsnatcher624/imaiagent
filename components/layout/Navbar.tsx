"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [menu, setMenu] = useState(false);
  const { data: session } = useSession();

  // Prevent hydration mismatch
  useEffect(() => setMounted(true), []);
  if (!mounted) {
    return (
      <nav className="flex justify-between items-center px-8 py-4 shadow-sm bg-white dark:bg-gray-900 sticky top-0 z-50">
        <Link
          href="/"
          className="text-2xl font-bold text-indigo-600 dark:text-indigo-400"
        >
          IamAIgent
        </Link>
      </nav>
    );
  }

  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-sm bg-white dark:bg-gray-900 sticky top-0 z-50 transition-colors duration-300">
      {/* Logo */}
      <Link
        href="/"
        className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 hover:opacity-90 transition"
      >
        IamAIgent
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-6 text-gray-700 dark:text-gray-200">

        <Link href="/pricing" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
          Pricing
        </Link>

        <Link href="/contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
          Contact
        </Link>

        {/* 🔹 If NOT logged in */}
        {!session?.user && (
          <Link
            href="/signin"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            Sign In
          </Link>
        )}

        {/* 🔹 If LOGGED IN */}
        {session?.user && (
          <div className="relative">
            <button
              onClick={() => setMenu(!menu)}
              className="flex items-center gap-2 hover:opacity-80 transition"
            >
              <img
                src={session.user.image ?? "/default-avatar.png"}
                alt="avatar"
                className="w-8 h-8 rounded-full border"
              />
              <span>{session.user.name?.split(" ")[0]}</span>
            </button>

            {menu && (
              <div className="absolute right-0 mt-2 bg-white dark:bg-gray-800 shadow-md border rounded-lg w-40 p-2 z-50">
                <Link
                  href="/dashboard"
                  className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  Dashboard
                </Link>

                <Link
                  href="/dashboard/settings"
                  className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  Settings
                </Link>

                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-red-600 rounded"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
