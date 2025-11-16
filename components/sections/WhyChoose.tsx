"use client";

import { motion } from "framer-motion";

export default function WhyChoose() {
  return (
    <section className="w-full bg-white dark:bg-gray-800 py-20 px-6">
      <div className="max-w-6xl mx-auto text-left">

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100 mb-3">
            Why Choose IamAIgent
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            The Smart Choice for AI Automation
          </h2>

          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Join teams that run on reliable AI agents instead of manual work.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Lightning-fast setup",
              desc: "Launch AI agents in days, not months.",
            },
            {
              title: "Enterprise-grade security",
              desc: "Encrypted data + SOC-style security.",
            },
            {
              title: "Expert support",
              desc: "Real humans helping you scale automation.",
            },
            {
              title: "Global scale",
              desc: "Infrastructure ready for thousands of workflows.",
            },
            {
              title: "Support automation",
              desc: "Cut response times dramatically.",
            },
            {
              title: "Data & reporting",
              desc: "Turn logs into insights automatically.",
            },
          ].map((card, idx) => (
            <motion.div
              key={card.title}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white text-lg font-semibold shadow-md shadow-indigo-500/40">
                {idx + 1}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
