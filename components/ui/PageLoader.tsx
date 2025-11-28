 /* "use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500); // same timing you used
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            bg-white dark:bg-gray-900
          "
        >
          {/* === Google-style animated logo sequence === */
        //  <div className="flex flex-col items-center">
            {/* Step Animation: dot → line → full logo */}
           {/* <motion.div
              initial="dot"
              animate="full"
              variants={{
                dot: {
                  scale: 0.4,
                  opacity: 0.4,
                },
                line: {
                  scale: 0.6,
                  opacity: 0.7,
                },
                full: {
                  scale: 1,
                  opacity: 1,
                },
              }}
              transition={{
                duration: 1.1,
                times: [0, 0.5, 1],
                ease: "easeOut",
              }}
            >
              <Image
                src="/loader-logo.webp"
                alt="IamAIgent Loader Logo"
                width={140}
                height={140}
                priority
                className="select-none"
              />
            </motion.div> 

            {/* Bottom bar pulse (Google Ads style) */}
           {/* <motion.div
              className="mt-3 h-2 w-14 bg-indigo-400/40 rounded-full"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 0.5, scale: 1 }}
              transition={{
                delay: 0.5,
                duration: 0.8,
                repeat: Infinity,
                repeatType: "reverse",   
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
} 
 */ }