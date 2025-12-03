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

declare global {
  interface Window {
    grecaptcha?: any;
  }
}

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const [humanVerified, setHumanVerified] = useState(false);
  const [requireCaptcha, setRequireCaptcha] = useState(false);
  const [checkingHuman, setCheckingHuman] = useState(false);
  const [loading, setLoading] = useState(false);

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
        action: "forgot_password",
      });

      if (!token) return false;

      const res = await fetch("/api/recaptcha/verify-v3", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, action: "forgot_password" }),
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
        body: JSON.stringify({ token, action: "forgot_password" }),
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

  async function submit(e: React.FormEvent) {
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

    const res = await fetch("/api/send-reset-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    setLoading(false);

    if (data.error) {
      toast.error(data.error);
    } else {
      toast.success("OTP sent to your email");
      router.push(`/success/otp-sent?email=${encodeURIComponent(email)}`);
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
          <h2 className="text-2xl font-semibold text-gray-900">
            Reset your password
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Enter your email and we&apos;ll send you a 6-digit OTP to reset
            access securely.
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Account email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@company.com"
              className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2.5 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="pt-2">
            {!requireCaptcha ? (
              <button
                type="submit"
                disabled={isBusy}
                className="flex w-full items-center justify-center rounded-lg bg-gradient-to-b from-indigo-600 to-indigo-700 px-4 py-2.5 text-sm font-medium text-white shadow-[0_8px_18px_rgba(15,23,42,0.35)] transition hover:from-indigo-500 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isBusy ? "Sending OTP..." : "Send OTP"}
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
                {isBusy ? "Sending OTP..." : "Send OTP"}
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
