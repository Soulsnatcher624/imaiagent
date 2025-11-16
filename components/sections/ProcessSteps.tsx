"use client";

import { motion } from "framer-motion";

export default function ProcessSteps() {
  return (
    <section className="w-full bg-indigo-50/70 dark:bg-gray-900 py-20 px-6 border-t border-indigo-100/60 dark:border-gray-800">
      <div className="max-w-6xl mx-auto text-left">

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/60 text-indigo-700 border border-indigo-100 mb-3">
            Our Process
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            From Idea to Implementation
          </h2>

          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Our proven 4-step framework to ship automation fast.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              title: "Discovery & planning",
              desc: "We map your workflows to find high-ROI opportunities.",
            },
            {
              title: "Custom development",
              desc: "We build the agents tailored to your brand + stack.",
            },
            {
              title: "Integration & testing",
              desc: "Deep integration + QA optimization.",
            },
            {
              title: "Launch & support",
              desc: "Go live with ongoing monitoring.",
            },
          ].map((step, idx) => (
            <motion.div
              key={step.title}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="rounded-2xl bg-white dark:bg-gray-900 border border-indigo-100/70 dark:border-gray-700 shadow-sm hover:shadow-md p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-semibold shadow-md">
                {idx + 1}
              </div>
              <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
