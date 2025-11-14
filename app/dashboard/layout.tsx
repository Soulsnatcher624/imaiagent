"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { Home, CreditCard, Settings, LogOut, Menu } from "lucide-react";

// This single-file layout contains: Header, Sidebar, and protected DashboardLayout
// Place this file at: app/dashboard/layout.tsx
// Usage: Next.js will automatically use it for the /dashboard route.

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/6 backdrop-blur-sm shadow-sm">
      {children}
    </span>
  );
}

function Header({ onToggleSidebar }: { onToggleSidebar?: () => void }) {
  return (
    <header className="flex items-center justify-between gap-4 px-6 py-4 border-b border-gray-100 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <button
          aria-label="Toggle sidebar"
          onClick={onToggleSidebar}
          className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
        >
          <Menu size={18} />
        </button>
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Dashboard</h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="px-3 py-2 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition text-sm font-medium">
          New Agent
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-semibold text-gray-900 dark:text-gray-50">—</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Plan • Free</div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Sidebar({ className = "" }: { className?: string }) {
  const nav = [
    { href: "/dashboard", label: "Overview", icon: <Home size={16} /> },
    { href: "/dashboard/billing", label: "Billing", icon: <CreditCard size={16} /> },
    { href: "/dashboard/agents", label: "AI Agents", icon: <Settings size={16} /> },
    { href: "/", label: "Back to site", icon: <LogOut size={16} /> },
  ];

  return (
    <aside className={`w-64 shrink-0 ${className} hidden md:block`}>
      <div className="sticky top-4 p-4 rounded-2xl bg-white shadow-sm border border-gray-100 dark:bg-zinc-900 dark:border-zinc-800">
        <div className="mb-6">
          <div className="text-xl font-bold text-indigo-600">IamAIgent</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Client dashboard</div>
        </div>

        <nav className="flex flex-col gap-2">
          {nav.map((n) => (
            <motion.a
              key={n.href}
              href={n.href}
              whileHover={{ x: 4 }}
              className="flex items-center gap-3 p-3 rounded-md hover:bg-gray-50 dark:hover:bg-zinc-800 transition text-gray-700 dark:text-gray-200"
            >
              <Icon>{n.icon}</Icon>
              <span className="font-medium">{n.label}</span>
            </motion.a>
          ))}
        </nav>

        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-zinc-800">
          <div className="text-xs text-gray-500 mb-2">Account</div>
          <Link href="/dashboard/settings" className="w-full block p-2 rounded-md hover:bg-gray-50 dark:hover:bg-zinc-800 transition text-sm">
            Profile & settings
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();

  // Client-side redirect logic — keeps it simple and robust in dev
  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      // not signed in -> go to signin page
      window.location.href = "/signin";
      return;
    }

    // If admin, redirect to /admin (you asked for C)
    // session.user?.role should be set by your NextAuth callbacks
    const role = (session as any)?.user?.role;
    if (role === "ADMIN") {
      if (typeof window !== "undefined" && window.location.pathname !== "/admin") {
        window.location.href = "/admin";
      }
      return;
    }
  }, [session, status]);

  // While auth is validating, show skeleton
  if (status === "loading" || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 rounded-full bg-indigo-100 animate-pulse mx-auto mb-4" />
          <div className="text-sm text-gray-600">Checking session…</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-[20rem_1fr] gap-6">
        <Sidebar />

        <div className="flex flex-col gap-6">
          <Header />

          <main className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-zinc-800 transition">
            {/* Top quick stats */}
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <motion.div whileHover={{ y: -4 }} className="p-4 rounded-lg bg-gradient-to-r from-indigo-50 to-white dark:from-zinc-800 dark:to-zinc-900 border border-gray-100 dark:border-zinc-800">
                <div className="text-sm text-gray-500 dark:text-gray-400">Agents</div>
                <div className="text-2xl font-semibold text-gray-900 dark:text-gray-50">0</div>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="p-4 rounded-lg bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800">
                <div className="text-sm text-gray-500 dark:text-gray-400">Usage</div>
                <div className="text-2xl font-semibold text-gray-900 dark:text-gray-50">—</div>
              </motion.div>
              <motion.div whileHover={{ y: -4 }} className="p-4 rounded-lg bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800">
                <div className="text-sm text-gray-500 dark:text-gray-400">Plan</div>
                <div className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">Free</div>
              </motion.div>
            </div>

            {/* Children (actual dashboard pages) */}
            <div>{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
