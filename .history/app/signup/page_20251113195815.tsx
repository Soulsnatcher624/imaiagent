// app/signup/page.tsx
"use client";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const router = useRouter();

  const validatePassword = (pwd: string) => {
    // medium rule: min 8 chars, includes number
    return pwd.length >= 8 && /\d/.test(pwd);
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) return toast.error("Passwords do not match");
    if (!validatePassword(password)) return toast.error("Password must be at least 8 chars and include a number");

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email, password }),
    });
    const data = await res.json();
    if (data?.error) {
      toast.error(data.error);
    } else {
      toast.success("Registered — check email for OTP");
      // redirect to verify page
      router.push(`/verify?email=${encodeURIComponent(email)}`);
    }
  }

  return (
    <main className="flex items-center justify-center min-h-screen px-6 bg-gray-50">
      <Toaster />
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Create an account</h2>
        <form onSubmit={submit}>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <input value={firstName} onChange={(e)=>setFirstName(e.target.value)} placeholder="First name" className="p-3 border rounded" required />
            <input value={lastName} onChange={(e)=>setLastName(e.target.value)} placeholder="Last name" className="p-3 border rounded" />
          </div>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full p-3 border rounded mb-3" type="email" required />
          <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="w-full p-3 border rounded mb-3" type="password" required />
          <input value={confirm} onChange={(e)=>setConfirm(e.target.value)} placeholder="Confirm password" className="w-full p-3 border rounded mb-4" type="password" required />
          <button className="w-full bg-indigo-600 text-white py-3 rounded">Create account</button>
        </form>
      </div>
    </main>
  );
}
