"use client";

import { motion } from "framer-motion";
import SuccessWrapper from "@/components/visual/SuccessWrapper";
import SuccessCheck from "@/components/visual/SuccessCheck";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function EmailVerifiedSuccess() {
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      router.push("/signin");
    }, 2600);
  }, []);

  return (
    <SuccessWrapper>
      <SuccessCheck />

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-2xl font-semibold text-gray-900 mb-2"
      >
        Email Verified!
      </motion.h2>

      <p className="text-gray-600 mb-6">
        Your email has been successfully verified.
      </p>

      <p className="text-sm text-gray-400">Redirecting...</p>
    </SuccessWrapper>
  );
}
