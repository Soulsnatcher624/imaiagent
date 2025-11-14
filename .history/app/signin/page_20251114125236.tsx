// app/signin/page.tsx
"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import toast from "react-hot-toast";
import Link from "next/link";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleCredentials(e: React.FormEvent) {
    e.preventDefault();
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });
    if (res?.error) {
      toast.error(res.error);
    } else {
      toast.success("Signed in");
      // client-side redirect to homepage (NextAuth will set cookie)
      window.location.href = "/dashboard";
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-50 px-6">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Sign in to IamAIgent</h2>

        <button
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="w-full mb-4 px-4 py-3 bg-red-500 text-white rounded-lg"
        >
          Continue with Google
        </button>

        <form onSubmit={handleCredentials}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full p-3 border rounded mb-3"
            type="email"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full p-3 border rounded mb-4"
            type="password"
            required
          />
          <button className="w-full bg-indigo-600 text-white py-3 rounded">Sign in</button>
        </form>

        <p className="mt-4 text-center text-sm">
          Don't have an account? <Link href="/signup" className="text-indigo-600">Sign up</Link>
        </p>
      </div>
    </main>
  );
}
