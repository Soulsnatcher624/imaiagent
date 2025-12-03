// app/signin/page.tsx (Sign-in)
"use client";

import { signIn } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Link from "next/link";
import { motion } from "framer-motion";
import ReCAPTCHA from "react-google-recaptcha";

const RECAPTCHA_V2_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY_V2 || "";
const RECAPTCHA_V3_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY_V3 || "";

function EyeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-4 w-4 ${props.className ?? ""}`}
    >
      <path
        d="M12 5C7 5 2.73 8.11 1 12c1.73 3.89 6 7 11 7s9.27-3.11 11-7c-1.73-3.89-6-7-11-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

function EyeOffIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-4 w-4 ${props.className ?? ""}`}
    >
      <path
        d="M3.28 2.22 2.22 3.28 4.58 5.6C3.06 6.61 1.8 8.07 1 10c1.73 3.89 6 7 11 7 1.74 0 3.4-.36 4.9-1l2.82 2.82 1.06-1.06-17.5-17.5ZM12 16c-2.21 0-4-1.79-4-4 0-.51.1-1 .29-1.45l5.16 5.16c-.45.19-.94.29-1.45.29Zm-.01-8c2.21 0 4 1.79 4 4 0 .45-.08.88-.21 1.28l2.98 2.98C20.94 14.91 22.2 13.45 23 11.52 21.27 7.63 17 4.52 12 4.52c-1.19 0-2.34.17-3.43.48l2.16 2.16c.4-.1.82-.16 1.26-.16Z"
        fill="currentColor"
      />
    </svg>
  );
}

declare global {
  interface Window {
    grecaptcha?: any;
  }
}

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [humanVerified, setHumanVerified] = useState(false);
  const [requireCaptcha, setRequireCaptcha] = useState(false);
  const [checkingHuman, setCheckingHuman] = useState(false);

  const recaptchaRef = useRef<ReCAPTCHA | null>(null);

  useEffect(() => {
    if (!RECAPTCHA_V3_SITE_KEY) return;

    const scriptId = "recaptcha-v3-script";
    if (document.getElementById(scriptId)) return;

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_V3_SITE_KEY}`;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  async function runRecaptchaV3(): Promise<boolean> {
    if (!RECAPTCHA_V3_SITE_KEY) return true;
    if (!window.grecaptcha) return false;

    setCheckingHuman(true);
    try {
      const token = await window.grecaptcha.execute(RECAPTCHA_V3_SITE_KEY, {
        action: "signin",
      });

      if (!token) return false;

      const res = await fetch("/api/recaptcha/verify-v3", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, action: "signin" }),
      });

      const data = await res.json();
      if (data?.success) {
        setHumanVerified(true);
        return true;
      }

      setRequireCaptcha(true);
      return false;
    } catch (error) {
      console.error("reCAPTCHA v3 error:", error);
      setRequireCaptcha(true);
      return false;
    } finally {
      setCheckingHuman(false);
    }
  }

  async function handleCredentials(e: React.FormEvent) {
    e.preventDefault();

    if (!humanVerified) {
      if (requireCaptcha) {
        toast.error("Please complete the security verification.");
        return;
      }

      const ok = await runRecaptchaV3();
      if (!ok) {
        return;
      }
    }

    setLoading(true);

    try {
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

      if (!res) {
        toast.error("Authentication failed — no response from server.");
        return;
      }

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

  async function handleCaptchaChange(token: string | null) {
    if (!token) {
      setHumanVerified(false);
      return;
    }

    try {
      setCheckingHuman(true);
      const res = await fetch("/api/recaptcha/verify-v2", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, action: "signin" }),
      });
      const data = await res.json();

      if (data?.success) {
        setHumanVerified(true);
        setRequireCaptcha(false);
        toast.success("Verification completed");
      } else {
        setHumanVerified(false);
        toast.error("Verification failed, please try again.");
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }
      }
    } catch (error) {
      console.error("reCAPTCHA v2 error:", error);
      toast.error("Security check failed, please retry.");
      if (recaptchaRef.current) {
        recaptchaRef.current.reset();
      }
    } finally {
      setCheckingHuman(false);
    }
  }

  const isBusy = loading || checkingHuman;

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white/90 p-8 shadow-lg"
      >
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-gray-900">
            Sign in to IamAIgent
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Access your secure admin console
          </p>
        </div>

        <form onSubmit={handleCredentials} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Work email
            </label>
            <input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2.5 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2.5 pr-10 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-2 flex items-center px-1 text-gray-500 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
          </div>

          <div className="pt-2">
            {!requireCaptcha ? (
              <button
                type="submit"
                disabled={isBusy}
                className="flex w-full items-center justify-center rounded-lg bg-gradient-to-b from-indigo-600 to-indigo-700 px-4 py-2.5 text-sm font-medium text-white shadow-[0_8px_18px_rgba(15,23,42,0.35)] transition hover:from-indigo-500 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isBusy ? "Signing in..." : "Sign in"}
              </button>
            ) : RECAPTCHA_V2_SITE_KEY ? (
              <div className="flex w-full justify-center">
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={RECAPTCHA_V2_SITE_KEY}
                  onChange={handleCaptchaChange}
                />
              </div>
            ) : (
              <button
                type="submit"
                disabled={isBusy}
                className="flex w-full items-center justify-center rounded-lg bg-gradient-to-b from-indigo-600 to-indigo-700 px-4 py-2.5 text-sm font-medium text-white shadow-[0_8px_18px_rgba(15,23,42,0.35)] transition hover:from-indigo-500 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isBusy ? "Signing in..." : "Sign in"}
              </button>
            )}
          </div>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs uppercase tracking-wide text-gray-400">
            or
          </span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <button
          type="button"
          onClick={() => {
            setGoogleLoading(true);
            signIn("google", { callbackUrl: "/" });
          }}
          disabled={googleLoading}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {googleLoading ? (
            "Loading..."
          ) : (
            <>
              <img
                src="/google.svg"
                alt="Google"
                className="h-4 w-4"
                loading="lazy"
              />
              Continue with Google
            </>
          )}
        </button>

        <div className="mt-6 space-y-3 text-center text-xs text-gray-500">
          <p>
            New here?{" "}
            <Link
              href="/signup"
              className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              Sign up
            </Link>
          </p>
          <p className="inline-flex items-baseline justify-center gap-1 text-[12px] leading-snug text-gray-500 text-center">
            <span aria-hidden="true" className="relative top-[1px]">
              🔒
            </span>
            <span className="leading-snug">
              Encrypted authentication · Protected against automated abuse
            </span>
          </p>
        </div>
      </motion.div>
    </main>
  );
}
