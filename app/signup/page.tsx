// app/signup/page.tsx (Sign-up)
"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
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

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [humanVerified, setHumanVerified] = useState(false);
  const [requireCaptcha, setRequireCaptcha] = useState(false);
  const [checkingHuman, setCheckingHuman] = useState(false);

  const recaptchaRef = useRef<ReCAPTCHA | null>(null);

  const router = useRouter();

  const validatePassword = (pwd: string) =>
    pwd.length >= 8 && /\d/.test(pwd);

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
        action: "signup",
      });

      if (!token) return false;

      const res = await fetch("/api/recaptcha/verify-v3", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, action: "signup" }),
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

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }
    if (!validatePassword(password)) {
      toast.error("Password must be 8+ chars with a number");
      return;
    }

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
        body: JSON.stringify({ token, action: "signup" }),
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
            Create your account
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Join{" "}
            <span className="font-medium text-indigo-600">IamAIgent</span> and
            set up your workspace
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700"
              >
                First name
              </label>
              <input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Jane"
                required
                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2.5 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700"
              >
                Last name
              </label>
              <input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2.5 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              />
            </div>
          </div>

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
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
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
            <p className="text-xs text-gray-500">
              Minimum 8 characters, including at least one number.
            </p>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700"
            >
              Confirm password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Re-enter your password"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                required
                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2.5 pr-10 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              />
              <button
                type="button"
                aria-label={
                  showConfirm ? "Hide confirm password" : "Show confirm password"
                }
                onClick={() => setShowConfirm((prev) => !prev)}
                className="absolute inset-y-0 right-2 flex items-center px-1 text-gray-500 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                {showConfirm ? <EyeOffIcon /> : <EyeIcon />}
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
                {isBusy ? "Creating account..." : "Create account"}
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
                {isBusy ? "Creating account..." : "Create account"}
              </button>
            )}
          </div>
        </form>

        <div className="mt-6 space-y-3 text-center text-xs text-gray-500">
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
