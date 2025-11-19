// app/our-services/page.tsx

"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type AgentCard = {
  name: string;
  slug: string; // blog-automation-agent etc.
  desc: string;
  gradient: string;
  active: boolean;
  features?: string[];
};

const AGENTS: AgentCard[] = [
  {
    name: "Blog Automation Agent",
    slug: "blog-automation-agent",
    desc: "AI-driven automation that researches, writes, and posts SEO-optimized blogs.",
    gradient: "from-indigo-500 to-purple-500",
    active: true,
    features: [
      "AI Research + Writing",
      "SEO Optimization",
      "Auto Publishing",
      "Weekly Reports",
      "Human Review System",
    ],
  },
  {
    name: "Social Media Manager",
    slug: "social-media-automation-agent",
    desc: "Automates content, captions, and scheduling across your social media.",
    gradient: "from-pink-500 to-rose-500",
    active: false,
  },
  {
    name: "Lead Generation Agent",
    slug: "lead-generation-automation-agent",
    desc: "Find, qualify, and nurture leads automatically.",
    gradient: "from-blue-500 to-cyan-500",
    active: false,
  },
  {
    name: "Email Marketing Agent",
    slug: "email-marketing-automation-agent",
    desc: "AI-powered newsletters and campaign optimisation.",
    gradient: "from-amber-500 to-orange-500",
    active: false,
  },
  {
    name: "YouTube Automation Agent",
    slug: "youtube-automation-agent",
    desc: "Script, title, and thumbnail generation — all in one workflow.",
    gradient: "from-teal-500 to-emerald-500",
    active: false,
  },
  {
    name: "Data Analyst Agent",
    slug: "data-analyst-automation-agent",
    desc: "Analyse datasets and generate actionable reports.",
    gradient: "from-slate-500 to-gray-700",
    active: false,
  },
];

export default function OurServicesPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* HERO – matches pricing vibe */}
      <section className="border-b border-gray-200/70 bg-gradient-to-b from-indigo-50 via-white to-white">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-indigo-500 mb-3">
                Our services
              </p>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                Choose your{" "}
                <span className="text-indigo-600">automation agent</span>{" "}
                first.
              </h1>
              <p className="text-sm md:text-base text-gray-600">
                Pick the type of AI agent you want — blog, social, email, or
                internal tools. On the next step, you&apos;ll pick a pricing
                plan that fits your stage.
              </p>
            </div>

            <div className="text-xs md:text-sm text-gray-500 max-w-xs">
              <p className="font-medium text-gray-700 mb-1">
                How it works:
              </p>
              <ol className="space-y-1 list-decimal pl-4">
                <li>Select an AI agent from this page.</li>
                <li>On the pricing page, choose Starter / Growth / Agency.</li>
                <li>Checkout via Razorpay and we start the implementation.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* AGENT GRID */}
      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {AGENTS.map((agent, index) => (
              <motion.div
                key={agent.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.4 }}
                className="relative bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-200 overflow-hidden flex flex-col min-h-[360px]"
              >
                {/* Soft gradient for active agent */}
                {agent.active && (
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${agent.gradient} opacity-10 pointer-events-none`}
                  />
                )}

                {/* Grey/locked overlay for coming soon ones */}
                {!agent.active && (
                  <div className="absolute inset-0 bg-gray-100/80 flex items-center justify-center pointer-events-none">
                    <div className="flex flex-col items-center gap-1 text-center px-4">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gray-500">
                        Locked
                      </span>
                      <span className="text-sm font-medium text-gray-800">
                        Coming soon agents
                      </span>
                      <span className="text-[11px] text-gray-500">
                        Join the waitlist on WhatsApp to get early access.
                      </span>
                    </div>
                  </div>
                )}

                {/* Card content */}
                <div className="relative z-10 flex flex-col flex-1 p-6">
                  <div className="mb-4">
                    <h2 className="text-xl font-semibold text-gray-900 mb-1">
                      {agent.name}
                    </h2>
                    <p className="text-sm text-gray-600">{agent.desc}</p>
                  </div>

                  {agent.active && agent.features && (
                    <ul className="mb-6 space-y-1.5 text-sm text-gray-700">
                      {agent.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto flex flex-col sm:flex-row gap-2 pt-2">
                    {agent.active ? (
                      <>
                        <Link
                          href={`/pricing?agent=${agent.slug}`}
                          className="flex-1 inline-flex items-center justify-center rounded-lg bg-indigo-600 text-white py-2.5 text-sm font-semibold hover:bg-indigo-700 transition"
                        >
                          See pricing
                        </Link>

                        <a
                          href="https://wa.me/918707564301?text=Hi%20IamAIgent%20team%2C%20I%27d%20like%20to%20talk%20about%20your%20AI%20agents."
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-800 py-2.5 text-sm font-medium hover:bg-gray-50 transition"
                        >
                          Talk to us
                        </a>
                      </>
                    ) : (
                      <a
                        href="https://wa.me/918707564301?text=Hi%20IamAIgent%20team%2C%20I%27d%20like%20to%20join%20the%20waitlist%20for%20a%20new%20agent."
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center rounded-lg bg-gray-900 text-white py-2.5 text-sm font-semibold hover:bg-black transition"
                      >
                        Join waitlist
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
