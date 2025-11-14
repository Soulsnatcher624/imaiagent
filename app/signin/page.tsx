"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import toast from "react-hot-toast";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  async function handleCredentials(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    setLoading(false);

    if (res?.error) {
      toast.error(res.error);
    } else {
      toast.success("Signed in");
      window.location.href = "/dashboard";
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-50 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
      >
        <h2 className="text-3xl font-semibold mb-2 text-gray-800 text-center">
          Welcome back
        </h2>
        <p className="text-sm text-gray-500 mb-6 text-center">
          Sign in to continue to <span className="font-medium">IamAIgent</span>
        </p>

        {/* Form */}
        <form onSubmit={handleCredentials} className="space-y-3">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            type="email"
            required
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            type="password"
            required
          />

          <motion.button
            whileTap={{ scale: 0.96 }}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium shadow hover:bg-indigo-700 transition"
          >
            {loading ? "Signing in..." : "Sign in"}
          </motion.button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="h-px bg-gray-200 flex-1"></div>
          <span className="text-gray-400 text-sm">or</span>
          <div className="h-px bg-gray-200 flex-1"></div>
        </div>

        {/* Google Button */}
        <motion.button
          onClick={() => {
            setGoogleLoading(true);
            signIn("google", { callbackUrl: "/" });
          }}
          whileTap={{ scale: 0.97 }}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white shadow-sm hover:bg-gray-50 transition flex items-center justify-center gap-2"
        >
          {googleLoading ? (
            "Loading..."
          ) : (
            <>
              <img src="/google.svg" className="w-5 h-5" />
              Continue with Google
            </>
          )}
        </motion.button>

        <p className="mt-6 text-center text-sm text-gray-500">
          New here?{" "}
          <Link href="/signup" className="text-indigo-600 hover:underline">
            Create an account
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
