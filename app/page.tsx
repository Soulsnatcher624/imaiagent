"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import ClientOnly from "@/components/utils/ClientOnly";

// Normal sections (static)
import CompanyReviews from "@/components/sections/CompanyReviews";
import AgentsFeatureGrid from "@/components/sections/AgentsFeatureGrid";
import WhatWeOffer from "@/components/sections/WhatWeOffer"; // keep THIS one

// Lazy sections (heavy ones)
const FastSection = dynamic(() => import("@/components/sections/FastReliable"), { ssr: false });
const WhyChoose = dynamic(() => import("@/components/sections/WhyChoose"), { ssr: false });
const CustomerReviews = dynamic(() => import("@/components/sections/CustomerReviews"), { ssr: false });
const ProcessSteps = dynamic(() => import("@/components/sections/ProcessSteps"), { ssr: false });

// Starfield (disable on mobile inside component)
const ParticlesStarfield = dynamic(() => import("@/components/visual/ParticlesStarfield"), {
  ssr: false,
});

export default function HomePage() {
  return (
    <ClientOnly>
      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 text-center transition-colors duration-500">

        {/* ===== HERO SECTION ===== */}
        <section className="relative w-full overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <ParticlesStarfield />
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
              Automate tasks, streamline workflows, and scale operations using our AI-driven agents
              tailored to your business. Transform how you work with intelligent automation.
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
                🚀 Get Started
              </a>

              <a
                href="/request-custom-agent"
                className="px-6 py-3 border border-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-100 active:scale-95"
              >
                Request Custom Agent
              </a>
            </motion.div>
          </div>
        </section>

        {/* ===== HOMEPAGE SECTIONS IN ORDER ===== */}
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
