"use client";

import { motion } from "framer-motion";

export default function CustomerReviews() {
  return (
    <section className="w-full bg-gray-50 dark:bg-gray-900 py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-gray-900 dark:text-white mb-14 text-center"
        >
          What Our Customers Say
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            {
              name: "Ananya Sharma",
              quote: "Their AI agents run my content pipeline seamlessly. I’ve gained 3× engagement!",
              role: "Content Creator",
              img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
            },
            {
              name: "Rohit Deshmukh",
              quote: "My blog traffic doubled in 2 weeks after automating with IamAIgent.",
              role: "Marketing Specialist",
              img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7",
            },
            {
              name: "Meera Patel",
              quote: "The human review team ensures every post looks polished — zero errors!",
              role: "Quality Analyst",
              img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c",
            },
          ].map((r, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 250, damping: 20 }}
              className="rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl border border-gray-100 dark:border-gray-700 p-8"
            >
              {/* Stars */}
              <div className="flex gap-1 text-yellow-400 mb-4">
                {"★★★★★".split("").map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              <p className="text-gray-700 dark:text-gray-300 italic mb-6">
                “{r.quote}”
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={`${r.img}?q=80`}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {r.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {r.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
