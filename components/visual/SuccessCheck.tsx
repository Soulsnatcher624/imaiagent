"use client";

import { motion } from "framer-motion";

export default function SuccessCheck() {
  return (
    <motion.div
      initial={{ scale: 0.4, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 180, damping: 12 }}
      className="mx-auto mb-6"
    >
      <div className="h-20 w-20 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
        <motion.svg
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-12 h-12 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          viewBox="0 0 24 24"
        >
          <path d="M5 13l4 4L19 7" />
        </motion.svg>
      </div>
    </motion.div>
  );
}
