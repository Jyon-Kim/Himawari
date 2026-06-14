"use client";

import { motion } from "framer-motion";
import type { GardenStat } from "@/lib/types/database";

interface SunflowerFieldProps {
  garden: GardenStat[];
  onSelect: (memory: GardenStat) => void;
}

export function SunflowerField({ garden, onSelect }: SunflowerFieldProps) {
  if (garden.length === 0) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
        <span className="text-[40px] opacity-30" aria-hidden>
          🌱
        </span>
        <p className="font-display mt-6 text-[22px] font-light text-muted/60">
          花园还在等待第一颗种子
        </p>
        <p className="mt-2 text-[13px] font-light text-muted/40">
          写日记、上传照片或留言，都会让向日葵绽放
        </p>
      </div>
    );
  }

  return (
    <div className="relative min-h-[500px] overflow-hidden rounded-[32px]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,249,238,0.6) 0%, rgba(240,235,220,0.4) 50%, rgba(230,220,190,0.3) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(232,185,49,0.08)_0%,transparent_60%)]" />

      {garden.map((item, index) => (
        <motion.button
          key={item.id}
          type="button"
          className="absolute flex flex-col items-center"
          style={{
            left: `${item.position_x}%`,
            top: `${item.position_y}%`,
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.6,
            delay: index * 0.05,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ scale: 1.15, y: -4 }}
          onClick={() => onSelect(item)}
          aria-label={`查看回忆：${item.title}`}
        >
          <span className="text-[28px] drop-shadow-sm sm:text-[32px]">🌻</span>
        </motion.button>
      ))}

      <div className="absolute right-0 bottom-0 left-0 h-16 bg-gradient-to-t from-primary/5 to-transparent" />
    </div>
  );
}
