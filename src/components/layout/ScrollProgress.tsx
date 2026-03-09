"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-gold z-[150] origin-left will-change-transform"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
