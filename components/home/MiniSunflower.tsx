"use client";

import { motion } from "framer-motion";

export function MiniSunflower() {
  return (
    <motion.div
      className="relative flex h-8 w-8 items-center justify-center"
      animate={{ rotate: [0, 4, -4, 0] }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <motion.div
        className="absolute inset-0 rounded-full bg-primary/15"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <span className="relative text-[18px] leading-none" role="img" aria-hidden>
        🌻
      </span>
    </motion.div>
  );
}
