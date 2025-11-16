"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const validatePassword = (pwd: string) =>
    pwd.length >= 8 && /\d/.test(pwd);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) return toast.error("Passwords do not match");
    if (!validatePassword(password))
      return toast.error("Password must be 8+ chars with a number");

    setLoading(true);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        password,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (data?.error) toast.error(data.error);
    else {
      toast.success("Registered — check your email");
      router.push(`/verify?email=${encodeURIComponent(email)}`);
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-50 relative">
      {/* Glow background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute blur-3xl bg-indigo-500/30 w-[40rem] h-[40rem] -top-40 -left-40 rounded-full" />
        <div className="absolute blur-3xl bg-purple-500/30 w-[35rem] h-[35rem] bottom-0 -right-20 rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100 backdrop-blur-sm"
      >
        <h2 className="text-3xl font-semibold mb-2 text-gray-900 text-center">
          Create your account
        </h2>
        <p className="text-sm text-gray-500 mb-6 text-center">
          Join <span className="font-medium text-indigo-600">IamAIgent</span> today
        </p>

        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name"
              required
              className="p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition shadow-sm"
            />

            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last name"
              className="p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition shadow-sm"
            />
          </div>

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            required
            className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition shadow-sm"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            required
            className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition shadow-sm"
          />

          <input
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Confirm password"
            type="password"
            required
            className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition shadow-sm"
          />

          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium shadow-lg hover:bg-indigo-700 active:scale-95 transition disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Create account"}
          </motion.button>
        </form>
      </motion.div>
    </main>
  );
}
