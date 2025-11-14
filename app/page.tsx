"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Image from "next/image";
import ClientOnly from "@/components/utils/ClientOnly";

// ✅ load starfield dynamically, only client-side
const ParticlesStarfield = dynamic(
  () => import("@/components/visual/ParticlesStarfield"),
  { ssr: false }
);

const heroGlow = "pointer-events-none absolute -z-10 inset-0 overflow-hidden";
const glowBlob = "absolute blur-3xl rounded-full opacity-40";

export default function HomePage() {
  return (
    <ClientOnly>
      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 text-center transition-colors duration-500">
        {/* ===== HERO ===== */}
        <section className="relative w-full overflow-hidden">
          {/* starfield */}
          <div className="absolute inset-0 -z-10">
            <ParticlesStarfield />
          </div>

          {/* purple–indigo soft glows */}
          <div className={heroGlow} aria-hidden>
            <div className={`${glowBlob} bg-indigo-500/40 w-[50rem] h-[50rem] -top-40 -left-40`} />
            <div className={`${glowBlob} bg-purple-500/40 w-[45rem] h-[45rem] top-40 -right-32`} />
          </div>

          <div className="px-6 py-24">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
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
                className="px-6 py-3 bg-indigo-600 text-gray-100 font-bold rounded-lg shadow-md
             hover:bg-indigo-700 hover:text-white active:scale-95 transition-all duration-300 ease-out"
              >
                Get Started
              </a>

              <a
                href="/contact"
                className="px-6 py-3 border border-gray-300 text-gray-800 font-semibold rounded-lg
             hover:bg-gray-100 hover:border-gray-400 hover:text-gray-900 active:scale-95 transition-all duration-300 ease-out"
              >
                Contact Us
              </a>
            </motion.div>
          </div>
        </section>

        {/* ===== WHAT WE OFFER ===== */}
        <section className="w-full bg-white dark:bg-gray-800 py-20 px-6 border-t border-gray-100 dark:border-gray-700 transition-colors duration-500">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-gray-900 dark:text-white mb-10"
            >
              What We Offer
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "AI Blog Automation",
                  desc:
                    "From keyword research to SEO-optimized publishing — done automatically.",
                  img: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop",
                },
                {
                  title: "Instagram Growth Agent",
                  desc:
                    "Generate, schedule, and post high-engagement content daily.",
                  img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop",
                },
                {
                  title: "Human-in-the-Loop Review",
                  desc:
                    "Every task is reviewed by a real expert before going live.",
                  img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 250, damping: 18 }}
                  className="bg-gray-50 dark:bg-gray-900 rounded-xl border dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                >
                  <div className="h-44 w-full overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 text-left">
                    <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== WHY CHOOSE US ===== */}
        <section className="w-full bg-indigo-50 dark:bg-gray-800 py-20 px-6 transition-colors duration-500">
          <div className="max-w-6xl mx-auto text-left">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center"
            >
              Why Choose IamAIgent?
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-10">
              {[
                {
                  title: "Human + AI Efficiency",
                  desc:
                    "We combine automation with human supervision for 100% reliability.",
                  img: "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=1200&auto=format&fit=crop",
                },
                {
                  title: "No Missed Deadlines",
                  desc:
                    "Your blog or social post schedule runs like clockwork, even while you sleep.",
                  img: "https://images.unsplash.com/photo-1678962855975-8daa6a89a187?q=80&w=1200&auto=format&fit=crop",
                },
                {
                  title: "Data Privacy First",
                  desc:
                    "We encrypt all sensitive data — your content, credentials, and customer info stay safe.",
                  img: "https://images.unsplash.com/photo-1510511233900-1982d92bd835?q=80&w=1200&auto=format&fit=crop",
                },
              ].map((feature) => (
                <motion.div
                  key={feature.title}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 250, damping: 18 }}
                  className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col"
                >
                  <div className="h-44 w-full overflow-hidden">
                    <img
                      src={feature.img}
                      alt={feature.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CUSTOMER REVIEWS ===== */}
        <section className="w-full bg-white dark:bg-gray-900 py-20 px-6 transition-colors duration-500">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center"
            >
              What Our Customers Say
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Ananya Sharma",
                  quote:
                    "Their AI agents run my content pipeline seamlessly. I’ve gained 3x engagement!",
                  avatar:
                    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
                },
                {
                  name: "Rohit Deshmukh",
                  quote:
                    "My blog traffic doubled in 2 weeks after automating with IamAIgent.",
                  avatar:
                    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
                },
                {
                  name: "Meera Patel",
                  quote:
                    "The human review team ensures every post looks polished — zero errors!",
                  avatar:
                    "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=800&auto=format&fit=crop",
                },
              ].map((r) => (
                <motion.div
                  key={r.name}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 250, damping: 18 }}
                  className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl border dark:border-gray-700 hover:shadow-md transition text-left"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={r.avatar}
                      alt={r.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {r.name}
                    </p>
                  </div>
                  <p className="italic text-gray-700 dark:text-gray-300">
                    “{r.quote}”
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="w-full bg-indigo-600 dark:bg-indigo-700 py-20 text-white text-center transition-colors duration-500">
          <h2 className="text-3xl font-bold mb-6">Ready to Automate Smarter?</h2>
          <p className="text-indigo-100 dark:text-indigo-200 mb-8">
            Get your AI-powered content engine running today. Human-guided, always on.
          </p>
          <a
            href="/pricing"
            className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold shadow-md
                 hover:bg-gray-100 dark:hover:bg-gray-200 hover:shadow-lg active:scale-95 transition"
          >
            View Plans
          </a>
        </section>
      </main>
    </ClientOnly>
  );
}
