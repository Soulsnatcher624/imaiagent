// app/dashboard/page.tsx
"use client";

import { useSession } from "next-auth/react";
import { motion } from "framer-motion";

export default function DashboardHome() {
  const { data: session } = useSession();

  const userName = session?.user?.name || "User";

  return (
    <div className="p-0 md:p-2">
      {/* Top Greeting */}
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Welcome back, {userName}! 👋
      </h1>
      <p className="text-gray-500 mb-8">
        Here’s a quick overview of your account.
      </p>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Card 1 — Plan */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white p-6 rounded-2xl shadow-md border"
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Your Plan</h3>
          <p className="text-2xl font-bold text-indigo-600">Free Tier</p>
          <p className="text-gray-500 mt-1 text-sm">Upgrade anytime</p>
        </motion.div>

        {/* Card 2 — Usage */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white p-6 rounded-2xl shadow-md border"
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Agent Usage
          </h3>
          <p className="text-2xl font-bold text-indigo-600">0 / 50</p>
          <p className="text-gray-500 mt-1 text-sm">Monthly limit</p>
        </motion.div>

        {/* Card 3 — Billing */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white p-6 rounded-2xl shadow-md border"
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Billing Status
          </h3>
          <p className="text-2xl font-bold text-indigo-600">No payments</p>
          <p className="text-gray-500 mt-1 text-sm">View billing history</p>
        </motion.div>
      </div>

      {/* Future: Activity, Projects, etc */}
      <div className="bg-white p-6 rounded-2xl shadow-md border">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>

        <p className="text-gray-500">
          No activity yet — start using your AI agents to see logs here.
        </p>
      </div>
    </div>
  );
}
