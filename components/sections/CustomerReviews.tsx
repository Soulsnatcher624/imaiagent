"use client";

import { motion } from "framer-motion";

function StarIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-4 w-4 text-yellow-400"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.377 2.455a1 1 0 00-.364 1.118l1.286 3.97c.3.921-.755 1.688-1.54 1.118l-3.377-2.455a1 1 0 00-1.175 0l-3.377 2.455c-.785.57-1.84-.197-1.54-1.118l1.286-3.97a1 1 0 00-.364-1.118L2.05 9.397c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.286-3.97z" />
    </svg>
  );
}

export default function CustomerReviews() {
  return (
    <section className="w-full bg-gray-50 dark:bg-gray-900 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading can stay animated */}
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
              name: "Sophie",
              quote:
                "Their AI agents run my content pipeline seamlessly. I’ve gained 3× engagement!",
              role: "Content Creator",
              img: "/reviews/Sophie.webp",
            },
            {
              name: "Stephen",
              quote:
                "My blog traffic doubled in 2 weeks after automating with IamAIgent.",
              role: "Marketing Specialist",
              img: "/reviews/Stephen.webp",
            },
            {
              name: "Shumei",
              quote:
                "The human review team ensures every post looks polished — zero errors!",
              role: "Quality Analyst",
              img: "/reviews/Shumei.webp",
            },
          ].map((r, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-8 shadow-[0_6px_24px_rgba(15,23,42,0.08)] hover:shadow-[0_10px_28px_rgba(15,23,42,0.12)] transition-shadow"
            >
              {/* Stars */}
              <div
                className="flex gap-1 mb-4"
                role="img"
                aria-label="5 out of 5 stars"
              >
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 dark:text-gray-300 italic leading-relaxed mb-7 relative">
                “{r.quote}”
              </p>

              {/* Avatar Block */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <img
                  src={r.img}
                  className="h-12 w-12 rounded-full object-cover"
                  alt={`${r.name} avatar`}
                  loading="lazy"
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
