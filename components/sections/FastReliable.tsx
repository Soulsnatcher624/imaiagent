"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function FastReliable() {
  return (
    <section className="w-full bg-white/70 dark:bg-gray-900/60 backdrop-blur-xl py-16 md:py-20 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center text-left">

        {/* LEFT — TEXT */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-50 text-xs font-medium text-indigo-700 px-3 py-1 mb-4 border border-indigo-100"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            5+ Years of AI Automation Excellence at IamAIgent
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Fast. Reliable.{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              AI Automation
            </span>
          </motion.h2>

          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-xl">
            Transform your business with battle-tested AI agents. Enjoy secure,
            fast execution, reduced busywork, and workflows that scale with you.
          </p>

          <ul className="space-y-3 mb-8 text-sm md:text-base">
            {[
              "Custom AI agent development for your stack",
              "Business process automation across teams",
              "24/7 smart monitoring & support",
              "Plug-&-play with WhatsApp, email, CRM and more",
              "Marketing, blogging & sales automation in one place",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 text-xs">
                  ✓
                </span>
                <span className="text-gray-700 dark:text-gray-200">{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="/pricing"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-indigo-600 text-white font-medium shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 active:scale-95 transition"
          >
            Explore Plans
          </a>

          <p className="text-xs text-gray-500 mt-3">
            Starting at just{" "}
            <span className="font-semibold text-gray-800 dark:text-gray-200">
              $199 a month
            </span>{" "}
            · 30-day money-back guarantee
          </p>
        </div>

        {/* RIGHT — ILLUSTRATION */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative mx-auto max-w-lg rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 p-[1px] shadow-2xl shadow-indigo-500/40">
            <div className="rounded-3xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl overflow-hidden">
              <div className="relative h-64 sm:h-72 md:h-80">
                <Image
                  src="/IamAIgent.webp"
                  alt="IamAIgent automation dashboard"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
