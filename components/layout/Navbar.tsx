"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const { data: session } = useSession();

  // avoid hydration mismatch
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <>
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 md:px-10 py-4 shadow-sm bg-white dark:bg-gray-900 sticky top-0 z-50 transition-all">
        
        {/* LOGO */}
        <Link
          href="/"
          className="text-2xl font-bold text-indigo-600 dark:text-indigo-400"
        >
          IamAIgent
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 dark:text-gray-200">
          <Link href="/our-services" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Our services
          </Link>

          <Link href="/contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Contact
          </Link>

          {/* USER NOT LOGGED IN */}
          {!session?.user && (
            <Link
              href="/signin"
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              Sign In
            </Link>
          )}

          {/* USER LOGGED IN */}
          {session?.user && (
            <div className="relative group">
              <button className="flex items-center gap-2">
                <img
                  src={session.user.image ?? "/default-avatar.png"}
                  className="w-8 h-8 rounded-full border"
                />
                <span>{session.user.name?.split(" ")[0]}</span>
              </button>

              {/* Dropdown */}
              <div className="absolute right-0 mt-3 bg-white dark:bg-gray-800 border shadow-md rounded-lg w-44 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition">
                <Link
                  href="/dashboard"
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Dashboard
                </Link>

                <Link
                  href="/dashboard/settings"
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Settings
                </Link>

                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

        {/* MOBILE TOGGLE BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(true)}
        >
          <FiMenu />
        </button>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden"
             onClick={() => setOpen(false)}
        ></div>
      )}

      {/* MOBILE SLIDE MENU */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white dark:bg-gray-900 shadow-lg z-50 transform 
        ${open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 md:hidden`}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">Menu</h2>
          <button className="text-2xl" onClick={() => setOpen(false)}>
            <FiX />
          </button>
        </div>

        <div className="flex flex-col px-6 py-4 text-gray-700 dark:text-gray-200 space-y-5">

          <Link
            href="/our-services"
            onClick={() => setOpen(false)}
            className="text-lg hover:text-indigo-600"
          >
            Our Services
          </Link>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="text-lg hover:text-indigo-600"
          >
            Contact
          </Link>

          {!session?.user && (
            <Link
              href="/signin"
              onClick={() => setOpen(false)}
              className="text-lg hover:text-indigo-600"
            >
              Sign In
            </Link>
          )}

          {session?.user && (
            <>
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="text-lg hover:text-indigo-600"
              >
                Dashboard
              </Link>

              <Link
                href="/dashboard/settings"
                onClick={() => setOpen(false)}
                className="text-lg hover:text-indigo-600"
              >
                Settings
              </Link>

              <button
                onClick={() => {
                  setOpen(false);
                  signOut({ callbackUrl: "/" });
                }}
                className="text-left text-red-600 text-lg hover:opacity-80"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
