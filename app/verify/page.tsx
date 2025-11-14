"use client";
export const dynamic = "force-dynamic";
export const runtime = "edge";


import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function VerifyPage() {
  const params = useSearchParams();
  const router = useRouter();
  const emailParam = params.get("email") || "";
  const [email, setEmail] = useState(emailParam);
  const [token, setToken] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, token }),
    });
    const data = await res.json();
    if (data?.error) {
      toast.error(data.error);
    } else {
      toast.success("Verified! You can now sign in.");
      router.push("/signin");
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen px-6 bg-gray-50">
      <Toaster />
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Verify your email</h2>
        <form onSubmit={submit}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full p-3 border rounded mb-3"
            type="email"
            required
          />
          <input
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="OTP code"
            className="w-full p-3 border rounded mb-4"
          />
          <button className="w-full bg-indigo-600 text-white py-3 rounded">
            Verify
          </button>
        </form>
      </div>
    </main>
  );
}
