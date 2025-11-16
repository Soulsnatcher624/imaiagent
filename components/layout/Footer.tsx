"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import {
  FaTwitter,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

import {
  FiMail,
  FiSend,
  FiMessageCircle,
  FiShield,
  FiBookOpen,
  FiLifeBuoy,
  FiZap,
} from "react-icons/fi";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email first.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error);

      toast.success("Subscribed! You’ll hear from us soon.");
      setEmail("");
    } catch (err: any) {
      toast.error(err.message || "Could not subscribe right now.");
    } finally {
      setLoading(false);
    }
  }

  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-32 bg-gradient-to-b from-gray-50 via-white to-white border-t overflow-visible">
      {/* soft background glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-[120px]"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ backgroundSize: "200% 200%" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* ================= NEWSLETTER ================= */}
        <div className="pt-16 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-4xl rounded-2xl bg-white shadow-2xl/30 ring-1 ring-gray-200 backdrop-blur-xl px-8 py-10 
                       flex flex-col gap-6 md:flex-row md:items-center"
          >
            {/* Left text */}
            <div className="flex-1 text-left">
              <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-indigo-600">
                <FiZap className="h-4 w-4" />
                Stay Updated
              </p>

              <h3 className="mt-2 text-xl md:text-2xl font-semibold text-gray-900">
                Get the latest AI agent & automation updates.
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Short, practical emails only — new features, playbooks, and automation ideas for IamAIgent.
              </p>
            </div>

            {/* Subscribe form */}
            <form
              onSubmit={handleSubscribe}
              className="w-full md:w-[360px] flex flex-col gap-3"
            >
              <div className="flex flex-col sm:flex-row gap-2">
                {/* Email input */}
                <div className="relative flex-1">
                  <FiMail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-3 py-2.5 
                               text-sm text-gray-900 shadow-sm 
                               focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                {/* Subscribe button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 
                             text-sm font-semibold text-white shadow-md 
                             hover:bg-indigo-700 active:scale-[0.97] 
                             disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                >
                  {loading ? (
                    "Subscribing..."
                  ) : (
                    <>
                      <FiSend className="mr-2 h-4 w-4" />
                      Subscribe
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-gray-400">
                No spam. Unsubscribe anytime in one click.
              </p>
            </form>
          </motion.div>
        </div>

        {/* ================= MAIN FOOTER GRID ================= */}
        <div className="grid gap-12 md:grid-cols-4 pb-14">
          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-indigo-600">IamAIgent</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Empowering your workflow with automation — blending human creativity with AI precision.
            </p>

            <div className="space-y-1 text-xs text-gray-400">
              <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1">
                <FiShield className="h-3.5 w-3.5 text-indigo-500" />
                <span>Secure by design</span>
              </div>
              <p>Built for creators, founders, and small teams.</p>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wide mb-4">
              Product
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                { name: "Home", href: "/" },
                { name: "Pricing", href: "/pricings" },
                { name: "Automations & Agents", href: "/#agents" },
                { name: "Sign in", href: "/signin" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-indigo-600 transition-colors flex items-center gap-2"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wide mb-4">
              Resources
            </h3>

            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/blog" className="flex items-center gap-2 hover:text-indigo-600">
                  <FiBookOpen className="h-4 w-4 text-indigo-500" />
                  Blog & Playbooks
                </Link>
              </li>

              <li>
                <Link href="/docs" className="flex items-center gap-2 hover:text-indigo-600">
                  <FiLifeBuoy className="h-4 w-4 text-indigo-500" />
                  Docs & Help Center
                </Link>
              </li>

              <li>
                <Link href="/changelog" className="flex items-center gap-2 hover:text-indigo-600">
                  <FiZap className="h-4 w-4 text-indigo-500" />
                  Changelog / Roadmap
                </Link>
              </li>

              <li className="flex items-center gap-2 text-gray-400 select-none cursor-default">
                <FiMessageCircle className="h-4 w-4" />
                Live chat
                <span className="ml-1 inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500">
                  Coming soon
                </span>
              </li>
            </ul>
          </div>

          {/* Social + legal */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wide mb-4">
              Connect & Support
            </h3>

            {/* Social icons */}
            <div className="flex gap-3 mb-5">
              {[
                { icon: FaTwitter, link: "https://twitter.com" },
                { icon: FaInstagram, link: "https://instagram.com" },
                { icon: FaFacebookF, link: "https://facebook.com" },
                { icon: FaLinkedinIn, link: "https://linkedin.com" },
              ].map(({ icon: Icon, link }) => (
                <motion.a
                  key={link}
                  href={link}
                  target="_blank"
                  className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-indigo-600 hover:text-white shadow-sm transition-all"
                  whileHover={{ scale: 1.12, y: -2 }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>

            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/privacy" className="flex items-center gap-2 hover:text-indigo-600">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="/terms" className="flex items-center gap-2 hover:text-indigo-600">
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <a
                  href="mailto:support@iamaigent.com"
                  className="flex items-center gap-2 hover:text-indigo-600"
                >
                  Email Support
                </a>
              </li>

              <li>
                <Link href="/status" className="flex items-center gap-2 hover:text-indigo-600">
                  Status & Uptime
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ================= BOTTOM COPYRIGHT ================= */}
        <div className="text-center py-10 text-xs text-gray-500 border-t border-gray-200">
          © {year} IamAIgent — Crafted with ❤️. All rights reserved.
        </div>
      </div>
      {/* Scroll to top button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="
    fixed
    z-40
    bottom-[96px]      /* <-- dynamic safe position above WhatsApp FAB */
    right-6
    bg-indigo-600
    text-white
    p-3
    rounded-full
    shadow-lg
    hover:bg-indigo-700
    active:scale-95
    transition-transform
  "
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Scroll to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 3a1 1 0 01.832.445l5 7a1 1 0 01-1.664 1.11L11 7.535V17a1 1 0 11-2 0V7.535L5.832 11.555A1 1 0 014.168 10.445l5-7A1 1 0 0110 3z" clipRule="evenodd" />
        </svg>
      </motion.button>


    </footer>
  );
}
