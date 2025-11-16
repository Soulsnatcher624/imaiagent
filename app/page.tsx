"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import ClientOnly from "@/components/utils/ClientOnly";

// lazy sections
const FastSection = dynamic(() => import("@/components/sections/FastReliable"), { ssr: false });
const WhyChoose = dynamic(() => import("@/components/sections/WhyChoose"), { ssr: false });
const WhatWeOffer = dynamic(() => import("@/components/sections/WhatWeOffer"), { ssr: false });
const CustomerReviews = dynamic(() => import("@/components/sections/CustomerReviews"), { ssr: false });
const ProcessSteps = dynamic(() => import("@/components/sections/ProcessSteps"), { ssr: false });

// starfield
const ParticlesStarfield = dynamic(() => import("@/components/visual/ParticlesStarfield"), {
  ssr: false,
});

const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

export default function HomePage() {
  return (
    <ClientOnly>
      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 text-center transition-colors duration-500">

        {/* ===== HERO SECTION (your original untouched) ===== */}
        <section className="relative w-full overflow-hidden">
          <div className="absolute inset-0 -z-10">
            {!isMobile && <ParticlesStarfield />}
          </div>

          <div className="px-6 py-24">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6"
            >
              Automate Your Digital Workflow with{" "}
              <span className="text-indigo-600 dark:text-indigo-400">AI Agents</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8"
            >
              Launch AI-powered automation for blogs, Instagram, Telegram, and more.
              Choose an agent, connect your account, and let automation do the rest.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex gap-4 justify-center"
            >
              <a
                href="/pricing"
                className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 active:scale-95"
              >
                🚀 Start Building AI Agents
              </a>

              <a
                href="/contact"
                className="px-6 py-3 border border-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-100 active:scale-95"
              >
                Contact Us
              </a>
            </motion.div>
          </div>
        </section>

        {/* ===== LAZY LOADED SECTIONS ===== */}
        <FastSection />
        <WhyChoose />
        <WhatWeOffer />
        <CustomerReviews />
        <ProcessSteps />

      </main>
    </ClientOnly>
  );
}
