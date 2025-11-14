"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function BetaCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      // ⚙️ Later: Hook this with an API route (e.g., /api/subscribe)
      setTimeout(() => setEmail(""), 3000);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="relative py-20 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden"
    >
      {/* Animated gradient background shimmer */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-pink-500/30 blur-3xl opacity-70"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ backgroundSize: "200% 200%" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-4xl font-bold mb-4"
        >
          Join the <span className="text-yellow-300">Beta Program</span>
        </motion.h2>
        <p className="text-white/90 max-w-2xl mx-auto mb-10">
          Be among the first to access cutting-edge AI agents that automate your daily workflows.
          Get early access and exclusive perks.
        </p>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="px-5 py-3 rounded-full w-full sm:w-96 text-gray-900 outline-none focus:ring-4 focus:ring-yellow-300 transition"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-full shadow-md hover:bg-yellow-300 transition"
            >
              Join Beta 🚀
            </motion.button>
          </form>
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-200 font-semibold text-lg"
          >
            ✅ Thanks for joining! We’ll reach out soon.
          </motion.p>
        )}
      </div>
    </motion.section>
  );
}
