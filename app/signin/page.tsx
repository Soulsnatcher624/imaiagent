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

    try {
      // Check internet
      if (!navigator.onLine) {
        toast.error("No internet connection!");
        setLoading(false);
        return;
      }

      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      setLoading(false);

      // If no response from server
      if (!res) {
        toast.error("Authentication failed — no response from server.");
        return;
      }

      // If NextAuth returned error
      if (res.error) {
        if (res.error.toLowerCase().includes("credentials")) {
          toast.error("Incorrect email or password.");
        } else {
          toast.error(res.error);
        }
        return;
      }

      toast.success("Logged in!");
      setTimeout(() => {
        window.location.href = "/admin";
      }, 700);

    } catch (err) {
      console.error("SIGNIN ERROR:", err);
      toast.error("Unexpected error. Try again.");
      setLoading(false);
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-50 relative">
      {/* ===== Subtle Glow Background ===== */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute blur-3xl bg-indigo-500/30 w-[40rem] h-[40rem] -top-40 -left-40 rounded-full" />
        <div className="absolute blur-3xl bg-purple-500/30 w-[35rem] h-[35rem] bottom-0 -right-20 rounded-full" />
      </div>

      {/* ===== Auth Card ===== */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100 backdrop-blur-sm"
      >
        <h2 className="text-3xl font-semibold mb-2 text-gray-900 text-center">
          Welcome back
        </h2>

        <p className="text-sm text-gray-500 mb-6 text-center">
          Sign in to continue to{" "}
          <span className="font-medium text-indigo-600">IamAIgent</span>
        </p>

        {/* FORM */}
        <form onSubmit={handleCredentials} className="space-y-3">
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

          <div className="text-right">
            <Link
              href="/forgot-password"
              className="text-sm text-indigo-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium shadow-lg hover:bg-indigo-700 active:scale-95 transition disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </motion.button>
        </form>

        {/* DIVIDER */}
        <div className="flex items-center gap-3 my-6">
          <div className="h-px bg-gray-200 flex-1"></div>
          <span className="text-gray-400 text-sm">or</span>
          <div className="h-px bg-gray-200 flex-1"></div>
        </div>

        {/* GOOGLE BUTTON */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setGoogleLoading(true);
            signIn("google", { callbackUrl: "/" });
          }}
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
          <Link
            href="/signup"
            className="text-indigo-600 hover:underline font-medium"
          >
            Create an account
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
