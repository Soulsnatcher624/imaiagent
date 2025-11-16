"use client";

import { motion } from "framer-motion";

export default function WhatWeOffer() {
  return (
    <section className="w-full bg-white dark:bg-gray-900 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-14"
        >
          What We Offer
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "AI Blog Automation",
              desc: "SEO-optimized research, creation & publishing — fully automated.",
              rating: "4.9",
              users: "12K+",
              tag: "Content",
              icon: "✦",
            },
            {
              name: "Instagram Growth Agent",
              desc: "Auto-create, schedule & post high-engagement content daily.",
              rating: "4.8",
              users: "25K+",
              tag: "Social Media",
              icon: "⚡",
            },
            {
              name: "Human-in-the-Loop Review",
              desc: "Every post reviewed by a real expert before going live.",
              rating: "4.9",
              users: "18K+",
              tag: "Quality",
              icon: "✓",
            },
          ].map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="p-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition"
            >
              <span className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 bg-indigo-50 dark:bg-indigo-900/40 px-3 py-1 rounded-full mb-4">
                {card.icon} {card.tag}
              </span>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {card.name}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm">
                {card.desc}
              </p>

              <div className="flex items-center gap-4 text-gray-700 dark:text-gray-300 text-sm mb-6">
                <span>⭐ {card.rating}</span>
                <span>👥 {card.users}</span>
              </div>

              <a
                href="/pricing"
                className="w-full block text-center bg-indigo-600 text-white py-3 rounded-lg font-medium shadow hover:bg-indigo-700 active:scale-95 transition"
              >
                ⚡ Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
