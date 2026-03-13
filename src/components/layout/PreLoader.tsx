"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export function PreLoader({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 1000); // Wait for exit animation
    }, 2000); // 2 seconds

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-100 bg-[#0A0A0A] flex items-center justify-center overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {/* Top Half Exit */}
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2 bg-[#0A0A0A] z-101"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.66, 0, 0.24, 1] }}
          />
          {/* Bottom Half Exit */}
          <motion.div
            className="absolute bottom-0 left-0 w-full h-1/2 bg-[#0A0A0A] z-101"
            exit={{ y: "100%" }}
            transition={{ duration: 0.7, ease: [0.66, 0, 0.24, 1] }}
          />

          <div className="relative z-102 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-baseline gap-2 mb-2"
            >
              <Image
                src="/logo/logo.png"
                alt="Logo"
                width={100}
                height={100}
                className="h-12 object-contain"
              />
            </motion.div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="h-px bg-gold mb-3"
            />

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="font-body text-[#A09880] text-xs uppercase tracking-[0.3em]"
            >
              Fine Dining Experience
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
