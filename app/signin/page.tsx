"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function SignInPage() {
  const [email, setEmail] = useState("");

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border p-8">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">
          Welcome Back 👋
        </h1>
        <p className="text-gray-600 text-center mb-6">
          Sign in or create an account to continue
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        <button
          onClick={() => signIn("email", { email })}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition mb-3"
        >
          Continue with Email
        </button>

        <button
          onClick={() => signIn("google")}
          className="w-full border border-gray-300 py-3 rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition"
        >
          Continue with Google
        </button>
      </div>
    </main>
  );
}
