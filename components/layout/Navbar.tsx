// components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { FiMenu, FiX } from "react-icons/fi";

/**
 * Modern, responsive Navbar with:
 * - Desktop links + user dropdown (stays open while hovering)
 * - Mobile slide menu (locks body scroll)
 * - Sign Up / Login CTA in top-right
 * - Three placeholder links (Example, Blogs, Disclaimer)
 *
 * Customize links & styles as you like.
 */

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuTimeout = useRef<number | null>(null);
  const mobileRef = useRef<HTMLDivElement | null>(null);
  const userMenuRef = useRef<HTMLDivElement | null>(null);
  const { data: session } = useSession();

  // avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  // close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setUserMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // click outside handlers (mobile & user menu)
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node;
      if (mobileOpen && mobileRef.current && !mobileRef.current.contains(target)) {
        setMobileOpen(false);
      }
      if (userMenuOpen && userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [mobileOpen, userMenuOpen]);

  // lock body scroll when mobile menu open
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  if (!mounted) return null;

  // helpers for user menu hover (small delay so mouse movement doesn't close immediately)
  const openUserMenu = () => {
    if (userMenuTimeout.current) {
      window.clearTimeout(userMenuTimeout.current);
      userMenuTimeout.current = null;
    }
    setUserMenuOpen(true);
  };

  const closeUserMenu = () => {
    if (userMenuTimeout.current) window.clearTimeout(userMenuTimeout.current);
    userMenuTimeout.current = window.setTimeout(() => setUserMenuOpen(false), 150);
  };

  return (
    <>
      <nav className="flex items-center px-6 md:px-10 py-4 shadow-sm bg-white dark:bg-gray-900 sticky top-0 z-50 transition-all">
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          <Link href="/" className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
            ImAIagent
          </Link>
        </div>

        {/* Center: Desktop (hidden on mobile) */}
        <div className="hidden md:flex items-center gap-4 text-gray-700 dark:text-gray-200 ml-auto">
          <Link href="/our-services" className="hover:text-indigo-600 transition">
            Our services
          </Link>

          <Link href="/contact" className="hover:text-indigo-600 transition">
            Contact
          </Link>

          {/* user-visible placeholder links */}
          <Link href="/example" className="hover:text-indigo-600 transition">
            Example
          </Link>
          <Link href="/blogs" className="hover:text-indigo-600 transition">
            Blogs
          </Link>
          <Link href="/disclaimer" className="hover:text-indigo-600 transition mr-4">
            Disclaimer
          </Link>
        </div>

        {/* Right: SignUp/Login + user avatar or sign-in link */}
         <div className="flex items-center gap-4 ml-auto md:ml-4">

          {/* SignUp / Login CTA (desktop only) */}
          <Link
            href="/signin"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full 
    bg-indigo-600 text-white 
    font-semibold shadow-md shadow-indigo-500/30
    hover:bg-indigo-700 active:scale-95
    transition"
          >
            SignUp/Login
          </Link>

          {/* If user logged in show avatar + menu */}
          {session?.user ? (
            <div
              ref={userMenuRef}
              className="relative"
              onMouseEnter={openUserMenu}
              onMouseLeave={closeUserMenu}
            >
              <button
                aria-haspopup="true"
                aria-expanded={userMenuOpen}
                onClick={() => setUserMenuOpen((v) => !v)}
                className="flex items-center gap-2 px-2 py-1 rounded hover:opacity-90 transition"
              >
                <img
                  src={session.user.image ?? "/default-avatar.png"}
                  alt={session.user.name ?? "User avatar"}
                  className="w-8 h-8 rounded-full border"
                />
                <span className="hidden sm:inline-block">
                  {session.user.name?.split(" ")[0]}
                </span>
              </button>

              {/* Dropdown (controlled) */}
              <div
                className={`absolute right-0 mt-2 w-44 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg shadow-md transform origin-top-right transition-opacity duration-150 ${
                  userMenuOpen
                    ? "opacity-100 scale-100 pointer-events-auto"
                    : "opacity-0 scale-95 pointer-events-none"
                }`}
                role="menu"
                aria-label="User menu"
              >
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
          ) : null}

          {/* Mobile toggle */}
          <button
            className="md:hidden ml-1 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <FiMenu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile slide panel */}
      <aside
        ref={mobileRef}
        className={`fixed top-0 right-0 z-50 h-full w-[78%] max-w-xs bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-300 md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b dark:border-gray-800">
          <Link href="/" className="text-lg font-semibold text-indigo-600">
            IamAIgent
          </Link>
          <button className="p-2" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <FiX className="w-6 h-6" />
          </button>
        </div>

        <nav className="px-4 py-6 space-y-4 text-lg">
          <Link href="/our-services" onClick={() => setMobileOpen(false)} className="block">
            Our Services
          </Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)} className="block">
            Contact
          </Link>
          <Link href="/example" onClick={() => setMobileOpen(false)} className="block">
            Example
          </Link>
          <Link href="/blogs" onClick={() => setMobileOpen(false)} className="block">
            Blogs
          </Link>
          <Link href="/disclaimer" onClick={() => setMobileOpen(false)} className="block">
            Disclaimer
          </Link>

          <div className="pt-6 border-t dark:border-gray-800">
            {!session?.user ? (
              <Link
                href="/signin"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded bg-indigo-600 text-white text-center"
              >
                SignUp / Login
              </Link>
            ) : (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    signOut({ callbackUrl: "/" });
                    setMobileOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-red-600"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </nav>
      </aside>
    </>
  );
}
