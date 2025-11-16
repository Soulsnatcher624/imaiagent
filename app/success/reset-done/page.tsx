"use client";

import { motion } from "framer-motion";
import SuccessWrapper from "@/components/visual/SuccessWrapper";
import SuccessCheck from "@/components/visual/SuccessCheck";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ResetDoneSuccess() {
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
        Password Updated!
      </motion.h2>

      <p className="text-gray-600 mb-6">
        You can now log in using your new password.
      </p>

      <p className="text-sm text-gray-400">Redirecting to sign-in...</p>
    </SuccessWrapper>
  );
}
