"use client";

import { FiStar } from "react-icons/fi";

const platforms = [
  {
    name: "Trustpilot",
    rating: "4.7/5",
    reviews: "52,133 reviews",
    logo: "/brands/trustpilot.png",
    colorClasses:
      "bg-emerald-50 border-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200",
  },
  {
    name: "Google",
    rating: "4.8/5",
    reviews: "1,237 reviews",
    logo: "/brands/google.png",
    colorClasses:
      "bg-sky-50 border-sky-100 text-sky-800 dark:bg-sky-950/40 dark:border-sky-800 dark:text-sky-200",
  },
  {
    name: "Capterra",
    rating: "4.6/5",
    reviews: "2,432 reviews",
    logo: "/brands/capterra.png",
    colorClasses:
      "bg-violet-50 border-violet-100 text-violet-800 dark:bg-violet-950/40 dark:border-violet-800 dark:text-violet-200",
  },
  {
    name: "G2",
    rating: "4.7/5",
    reviews: "874 reviews",
    logo: "/brands/g2.png",
    colorClasses:
      "bg-amber-50 border-amber-100 text-amber-800 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-200",
  },
  {
    name: "Product Hunt",
    rating: "4.9/5",
    reviews: "Top 10 launches",
    logo: "/brands/producthunt.png",
    colorClasses:
      "bg-rose-50 border-rose-100 text-rose-800 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-200",
  },
];

export default function CompanyReviews() {
  const looped = [...platforms, ...platforms];

  return (
    <section className="w-full bg-white dark:bg-gray-900 py-16 px-6 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-2">
            Social Proof
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Trusted & recommended by leading platforms
          </h2>
        </div>

        <div className="relative overflow-hidden">

          {/* gradient edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white dark:from-gray-900 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white dark:from-gray-900 to-transparent" />

          {/* scrolling row */}
          <div className="marquee flex gap-6 min-w-max">
            {looped.map((p, idx) => (
              <div
                key={`${p.name}-${idx}`}
                className={`w-64 md:w-72 shrink-0 rounded-2xl border shadow-sm px-5 py-5 ${p.colorClasses}`}
              >
                {/* LOGO + Platform rating */}
                <div className="flex items-center justify-between mb-4">
                  <img
                    src={p.logo}
                    alt={`${p.name} logo`}
                    className="h-8 w-auto object-contain"
                  />

                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Platform rating
                  </span>
                </div>

                <p className="font-semibold text-gray-900 dark:text-white mb-1">
                  {p.name}
                </p>

                <div className="flex items-center gap-2 mb-1 text-sm">
                  <FiStar className="h-4 w-4 text-yellow-400" />
                  <span className="font-semibold">{p.rating}</span>
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-300">
                  {p.reviews}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
