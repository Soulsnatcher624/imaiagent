"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import OtpInput from "@/components/auth/OtpInput";
import ClientOnly from "@/components/utils/ClientOnly";

export default function ResetPasswordPage() {
  const params = useSearchParams();
  const router = useRouter();
  const emailParam = params.get("email") || "";

  const [email] = useState(emailParam);
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error("Enter the 6-digit OTP");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Updating password...");

    const res = await fetch("/api/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp, password }),
    });

    const data = await res.json();
    toast.dismiss(toastId);
    setLoading(false);

    if (data.error) {
      toast.error(data.error);
    } else {
      toast.success("Password updated!");
      router.push("/signin");
    }
  }

  return (
    <ClientOnly>
    <main className="flex items-center justify-center min-h-screen bg-gray-50 relative px-6">

      {/* ===== Background Glow ===== */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute blur-3xl bg-indigo-500/30 w-[38rem] h-[38rem] -top-28 -left-28 rounded-full"></div>
        <div className="absolute blur-3xl bg-purple-500/30 w-[32rem] h-[32rem] bottom-0 -right-20 rounded-full"></div>
      </div>

      {/* ===== Card ===== */}
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100 backdrop-blur-sm"
      >
        <h2 className="text-3xl font-semibold text-gray-900 text-center mb-2">
          Verify OTP
        </h2>

        <p className="text-sm text-gray-500 text-center mb-6">
          Enter the 6-digit code sent to{" "}
          <span className="font-medium text-indigo-600">{email}</span>
        </p>

        <form onSubmit={submit} className="space-y-6">

          {/* OTP INPUT — CLEAN & PREMIUM */}
          <div className="flex justify-center mb-6">
            <OtpInput value={otp} onChange={setOtp} />
          </div>

          {/* NEW PASSWORD */}
          <div className="flex flex-col items-center">
            <label className="block text-sm text-gray-700 mb-2 font-medium w-full text-left max-w-xs">
              New Password
            </label>

            <input
              type="password"
              placeholder="Enter new password"
              className="w-full max-w-xs px-4 py-3 border border-gray-200 rounded-xl 
               bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
               outline-none transition shadow-sm hover:shadow-md"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>


          {/* BUTTON */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium 
                       shadow-lg hover:bg-indigo-700 active:scale-95 transition 
                       disabled:opacity-50"
          >
            {loading ? "Updating..." : "Reset Password"}
          </motion.button>
        </form>
      </motion.div>
    </main>
    </ClientOnly>
  );
}
