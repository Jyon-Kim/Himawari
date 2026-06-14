"use client";

import { motion } from "framer-motion";

const PETALS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  x: `${10 + ((i * 23) % 80)}%`,
  size: 8 + (i % 3) * 3,
  duration: 28 + (i % 4) * 6,
  delay: i * 2.5,
  opacity: 0.025 + (i % 2) * 0.015,
}));

function Petal({ size, opacity }: { size: number; opacity: number }) {
  return (
    <svg
      width={size}
      height={size * 1.35}
      viewBox="0 0 20 28"
      fill="none"
      aria-hidden
      style={{ opacity }}
    >
      <ellipse
        cx="10"
        cy="14"
        rx="6"
        ry="11"
        fill="#E8B931"
        transform="rotate(-12 10 14)"
      />
    </svg>
  );
}

export function PetalBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute -top-48 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-primary/[0.04] blur-[100px]" />
      <div className="absolute top-[60%] -right-32 h-[400px] w-[400px] rounded-full bg-accent/[0.05] blur-[80px]" />

      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{ left: petal.x, top: "-4%" }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, petal.id % 2 === 0 ? 20 : -20, 0],
            rotate: [0, 120, 240],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Petal size={petal.size} opacity={petal.opacity} />
        </motion.div>
      ))}
    </div>
  );
}
