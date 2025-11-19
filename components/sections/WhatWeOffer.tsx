"use client";

import { motion } from "framer-motion";
import {
  FiEdit3,
  FiInstagram,
  FiShield,
  FiZap,
  FiUsers,
  FiStar,
} from "react-icons/fi";

const cards = [
  {
    name: "AI Blog Automation",
    desc: "SEO-optimized research, drafting & publishing — fully automated.",
    rating: "4.9",
    users: "12K+",
    tag: "Content Automation",
    Icon: FiEdit3,
    features: ["Keyword research", "Long-form drafting", "Auto publishing"],
  },
  {
    name: "Instagram Growth Agent",
    desc: "Auto-create, schedule & post high-engagement content every day.",
    rating: "4.8",
    users: "25K+",
    tag: "Social Media",
    Icon: FiInstagram,
    features: ["Daily posting", "Caption & hashtag AI", "DM workflows"],
  },
  {
    name: "Human-in-the-Loop Review",
    desc: "Every post is reviewed by a real expert before going live.",
    rating: "4.9",
    users: "18K+",
    tag: "Quality Control",
    Icon: FiShield,
    features: ["Brand-safe review", "Tone & style checks", "Final approvals"],
  },
];

export default function WhatWeOffer() {
  return (
    <section className="w-full bg-white dark:bg-gray-900 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-14"
        >
          What We Offer
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.name}
              className="flex flex-col h-full p-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow"
            >
              {/* Top badge */}
              <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/40 px-3 py-1 rounded-full mb-4">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white">
                  <card.Icon className="h-3 w-3" />
                </span>
                {card.tag}
              </div>

              {/* Title & desc */}
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {card.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">
                {card.desc}
              </p>

              {/* Key features chips */}
              <div className="flex flex-wrap gap-2 mb-5">
                {card.features.map((feature) => (
                  <span
                    key={feature}
                    className="inline-flex items-center gap-1 rounded-full bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 px-3 py-1 text-xs text-gray-700 dark:text-gray-200"
                  >
                    <FiZap className="h-3 w-3 text-indigo-500" />
                    {feature}
                  </span>
                ))}
              </div>

              {/* Rating / users */}
              <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-300 mb-6">
                <span className="inline-flex items-center gap-1">
                  <FiStar className="h-4 w-4 text-yellow-400" />
                  <span className="font-semibold">{card.rating}</span>
                  <span className="text-gray-400">avg rating</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <FiUsers className="h-4 w-4 text-indigo-500" />
                  <span className="font-semibold">{card.users}</span>
                  <span className="text-gray-400">users</span>
                </span>
              </div>

              {/* CTA */}
              <a
                href="/pricing"
                className="mt-auto inline-flex items-center justify-center gap-2 w-full bg-indigo-600 text-white py-3 rounded-lg font-medium shadow hover:bg-indigo-700 active:scale-[0.98] transition"
              >
                <FiZap className="h-4 w-4" />
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
