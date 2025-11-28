"use client";

import { useState, MouseEvent } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import ClientOnly from "@/components/utils/ClientOnly";
import InteractiveCircuitField from "@/components/visual/InteractiveCircuitField";

// Normal sections (static)
import CompanyReviews from "@/components/sections/CompanyReviews";
import AgentsFeatureGrid from "@/components/sections/AgentsFeatureGrid";
import WhatWeOffer from "@/components/sections/WhatWeOffer";


// Lazy sections (heavy ones)
const FastSection = dynamic(
  () => import("@/components/sections/FastReliable"),
  { ssr: false }
);
const WhyChoose = dynamic(
  () => import("@/components/sections/WhyChoose"),
  { ssr: false }
);
const CustomerReviews = dynamic(
  () => import("@/components/sections/CustomerReviews"),
  { ssr: false }
);
const ProcessSteps = dynamic(
  () => import("@/components/sections/ProcessSteps"),
  { ssr: false }
);

export default function HomePage() {
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => setMouse(null);

  return (
    <ClientOnly>
      <main className="flex flex-col items-stretch justify-center min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-500">
        {/* ===== HERO SECTION ===== */}
        {/* ================= HERO SECTION ================= */}
        <section
          className="relative w-full overflow-hidden bg-gradient-to-b from-white via-indigo-50/30 to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-900 border-b border-gray-200/70 dark:border-gray-800"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Background Circuit Mesh */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50/40 to-white dark:from-gray-900 dark:to-gray-950" />


          <div className="max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-24 md:pb-20">
            {/* Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/80 dark:bg-gray-900/70 border border-indigo-100/80 dark:border-indigo-900/60 px-3 py-1 text-[11px] font-medium text-indigo-700 dark:text-indigo-300 shadow-sm backdrop-blur-sm mb-4"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Agents for blogs, DMs & internal ops</span>
            </motion.div>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center">

              {/* ================= LEFT CONTENT ================= */}
              <div className="text-center lg:text-left">

                {/* Main Heading */}
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-[2.35rem] leading-tight md:text-5xl lg:text-[3.2rem] lg:leading-[1.1] font-bold mb-5 text-gray-900 dark:text-white"
                >
                  Ship{" "}
                  <span className="text-indigo-600 dark:text-indigo-400">production-ready AI agents</span>{" "}
                  without hiring a full team.
                </motion.h1>

                {/* Subtext */}
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.09, duration: 0.6 }}
                  className="text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-xl mx-auto lg:mx-0 mb-7"
                >
                  We design, build and maintain agents that write your content, reply to DMs and support
                  your internal workflows — all wired to your stack, with human-safe guardrails.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16, duration: 0.5 }}
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-5"
                >
                  <a
                    href="/pricing"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-indigo-600 text-white text-sm md:text-[15px] font-semibold shadow-md shadow-indigo-500/30 hover:bg-indigo-700 active:scale-95 transition-transform"
                  >
                    🚀 View plans & start
                  </a>

                  <a
                    href="/our-services"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-900/70 text-sm md:text-[15px] font-semibold text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 active:scale-95 transition-transform"
                  >
                    Explore ready-made agents
                  </a>
                </motion.div>

                {/* Trust Metrics */}
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.45 }}
                  className="flex flex-col sm:flex-row gap-4 sm:gap-7 items-center justify-center lg:justify-start text-xs md:text-[13px] text-gray-500 dark:text-gray-400"
                >
                  {/* avatars */}
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <span className="h-7 w-7 rounded-full bg-indigo-100 dark:bg-indigo-900/60 border border-white dark:border-gray-800" />
                      <span className="h-7 w-7 rounded-full bg-emerald-100 dark:bg-emerald-900/60 border border-white dark:border-gray-800" />
                      <span className="h-7 w-7 rounded-full bg-rose-100 dark:bg-rose-900/60 border border-white dark:border-gray-800" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-gray-100 text-[13px]">
                        14+ agents in production
                      </p>
                      <p>for creators, studios & SaaS teams</p>
                    </div>
                  </div>

                  <div className="h-px w-10 bg-gray-200 dark:bg-gray-700 hidden sm:block" />

                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                    <span className="font-semibold text-gray-800 dark:text-gray-100 text-[13px]">
                      Under 3 weeks
                    </span>
                    <span>from idea to live agent</span>
                  </div>
                </motion.div>
              </div>

              {/* ================= RIGHT-SIDE SNAPSHOT CARD ================= */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.6 }}
                className="relative"
              >
                <div className="relative rounded-2xl border border-indigo-100/70 dark:border-indigo-900/70 bg-white/90 dark:bg-gray-900/90 shadow-xl shadow-indigo-500/10 p-5 md:p-6 max-w-md mx-auto backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-500">
                        Live automation snapshot
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Example of a content + support setup
                      </p>
                    </div>
                    <span className="inline-flex items-center rounded-full bg-emerald-50 dark:bg-emerald-900/40 px-2 py-0.5 text-[11px] text-emerald-700 dark:text-emerald-200 border border-emerald-100 dark:border-emerald-800">
                      ● Stable
                    </span>
                  </div>

                  <div className="space-y-3 text-xs md:text-[13px]">
                    {/* blog automation */}
                    <div className="flex items-center justify-between rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 px-3 py-2.5">
                      <div>
                        <p className="font-semibold text-indigo-900 dark:text-indigo-100">
                          Blog automation agent
                        </p>
                        <p className="text-[11px] text-indigo-900/70 dark:text-indigo-200/80">
                          Drafts, SEO pass, auto-publish queue
                        </p>
                      </div>
                      <span className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-200">
                        12 posts/week
                      </span>
                    </div>

                    {/* dm support */}
                    <div className="flex items-center justify-between rounded-xl bg-gray-50 dark:bg-gray-800/80 px-3 py-2.5">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          DM support agent
                        </p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400">
                          IG + WhatsApp, escalates edge cases
                        </p>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                        83% auto-resolved
                      </span>
                    </div>

                    {/* internal ops */}
                    <div className="flex items-center justify-between rounded-xl bg-gray-50 dark:bg-gray-800/80 px-3 py-2.5">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          Internal ops agent
                        </p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400">
                          Pulls metrics, drafts updates, summarizes calls
                        </p>
                      </div>
                      <span className="text-[11px] font-semibold text-gray-700 dark:text-gray-200">
                        6 hrs/week saved
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
                    <span>Wired to your tools, not a toy demo.</span>
                    <a
                      href="/contact"
                      className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      Talk to us →
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>


        {/* ===== HOMEPAGE SECTIONS IN ORDER (unchanged) ===== */}
        <FastSection />
        <WhyChoose />
        <WhatWeOffer />
        <CompanyReviews />
        <AgentsFeatureGrid />
        <CustomerReviews />
        <ProcessSteps />
      </main>
    </ClientOnly>
  );
}
