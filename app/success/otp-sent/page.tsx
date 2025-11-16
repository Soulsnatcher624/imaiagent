"use client";

import { motion } from "framer-motion";
import SuccessWrapper from "@/components/visual/SuccessWrapper";
import SuccessCheck from "@/components/visual/SuccessCheck";
import Link from "next/link";

export default function OtpSentSuccess() {
  return (
    <SuccessWrapper>

      {/* Green Check with Correct Size */}
      <div className="flex justify-center mb-4">
        <div className="w-20 h-20 md:w-24 md:h-24">
          <SuccessCheck />
        </div>
      </div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="text-3xl font-semibold text-gray-900 mb-2 text-center"
      >
        OTP Sent!
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.35 }}
        className="text-gray-600 text-center max-w-sm mx-auto mb-6 leading-relaxed"
      >
        We’ve sent a 6-digit verification code to your email.  
        Please check your inbox and continue.
      </motion.p>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.35 }}
      >
        <Link
          href="/reset-password"
          className="block bg-indigo-600 text-white py-3 rounded-lg font-medium 
                     shadow-lg hover:bg-indigo-700 active:scale-95 transition text-center"
        >
          Continue
        </Link>
      </motion.div>
    </SuccessWrapper>
  );
}
