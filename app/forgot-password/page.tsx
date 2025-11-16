"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/send-reset-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    if (data.error) {
      toast.error(data.error);
    } else {
      toast.success("OTP sent to your email");

      // ✅ NEW — Redirect to success screen (correct UX flow)
      router.push(`/success/otp-sent?email=${encodeURIComponent(email)}`);
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-50 relative px-6">
      
      {/* ===== Background Glow ===== */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute blur-3xl bg-indigo-500/30 w-[38rem] h-[38rem] -top-28 -left-28 rounded-full"></div>
        <div className="absolute blur-3xl bg-purple-500/30 w-[32rem] h-[32rem] bottom-0 -right-20 rounded-full"></div>
      </div>

      {/* ===== Card ===== */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100 backdrop-blur-sm"
      >
        <h2 className="text-3xl font-semibold mb-2 text-gray-900 text-center">
          Reset your password
        </h2>

        <p className="text-sm text-gray-500 mb-6 text-center">
          Enter your email and we’ll send you a 6-digit OTP.
        </p>

        <form onSubmit={submit} className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 
                       focus:ring-indigo-500 outline-none transition shadow-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <motion.button
            whileTap={{ scale: 0.97 }}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg 
                       font-medium shadow-lg hover:bg-indigo-700 
                       active:scale-95 transition"
          >
            Send OTP
          </motion.button>
        </form>
      </motion.div>
    </main>
  );
}
