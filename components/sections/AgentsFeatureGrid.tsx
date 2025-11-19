"use client";

import {
  FiZap,
  FiGlobe,
  FiShield,
  FiClock,
  FiCpu,
  FiDatabase,
} from "react-icons/fi";

const features = [
  {
    title: "Intelligent Task Automation",
    desc: "Automate repetitive tasks with AI agents that learn and adapt to your workflows.",
    Icon: FiZap,
  },
  {
    title: "Seamless Integrations",
    desc: "Connect with 1000+ tools and platforms through our flexible API ecosystem.",
    Icon: FiGlobe,
  },
  {
    title: "Secure & Scalable",
    desc: "Enterprise-grade security and infrastructure designed to scale as you grow.",
    Icon: FiShield,
  },
  {
    title: "24/7 Agent Assistance",
    desc: "Your AI agents work around the clock, ensuring continuous productivity.",
    Icon: FiClock,
  },
  {
    title: "Advanced AI Models",
    desc: "Powered by cutting-edge language models and machine learning algorithms.",
    Icon: FiCpu,
  },
  {
    title: "Smart Data Processing",
    desc: "Process, enrich and analyse vast amounts of data with intelligent insights.",
    Icon: FiDatabase,
  },
];

export default function AgentsFeatureGrid() {
  return (
    <section className="w-full bg-indigo-50/70 dark:bg-gray-900 py-20 px-6 border-t border-indigo-100/70 dark:border-gray-800">
      <div className="max-w-6xl mx-auto text-center md:text-left">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-600 mb-3">
            Capabilities
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Powerful AI agents built for real work
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto md:mx-0">
            Deploy intelligent agents that understand your business and automate
            complex workflows with precision.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 shadow-sm p-6 flex flex-col"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/40">
                <f.Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
