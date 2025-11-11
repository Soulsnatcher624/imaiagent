"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import toast, { Toaster } from "react-hot-toast";

export default function SignInPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!email || !password) {
      toast.error("Please enter both email and password");
      setLoading(false);
      return;
    }

    const res = await signIn("credentials", {
      redirect: false,
      email, // same as username in CredentialsProvider
      password,
    });

    if (res?.ok) {
      toast.success("Logged in successfully!");
      router.push("/admin");
    } else {
      toast.error("Invalid credentials");
    }
    setLoading(false);
  };

  const handleGoogleLogin = () => signIn("google");

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Toaster position="top-center" />
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="flex justify-center mb-6">
          <button
            className={`w-1/2 py-2 font-medium ${
              tab === "signin" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-400"
            }`}
            onClick={() => setTab("signin")}
          >
            Sign In
          </button>
          <button
            className={`w-1/2 py-2 font-medium ${
              tab === "signup" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-400"
            }`}
            onClick={() => setTab("signup")}
          >
            Sign Up
          </button>
        </div>

        <h1 className="text-2xl font-bold text-center mb-6">
          {tab === "signin" ? "Welcome Back 👋" : "Create an Account 🚀"}
        </h1>

        <form onSubmit={handleCredentials} className="space-y-4">
          <input
            type="text"
            placeholder="Email or Username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? "Processing..." : tab === "signin" ? "Login" : "Register"}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between">
          <div className="w-full border-t border-gray-300"></div>
          <span className="px-3 text-gray-400 text-sm">or</span>
          <div className="w-full border-t border-gray-300"></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="mt-4 w-full flex items-center justify-center border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
        >
          <FcGoogle size={22} className="mr-2" />
          Continue with Google
        </button>
      </div>
    </main>
  );
}
