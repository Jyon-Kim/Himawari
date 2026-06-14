"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { GardenStat } from "@/lib/types/database";
import { formatDate } from "@/lib/utils/date";

const SOURCE_LABELS: Record<GardenStat["source_type"], string> = {
  diary: "日记",
  photo: "照片",
  message: "留言",
  mood: "心情",
};

interface MemoryPopupProps {
  memory: GardenStat | null;
  onClose: () => void;
}

export function MemoryPopup({ memory, onClose }: MemoryPopupProps) {
  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            className="glass-surface-strong relative z-10 w-full max-w-md rounded-[28px] p-8 sm:p-10"
            initial={{ scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-6 right-6 text-muted transition-colors hover:text-foreground"
              aria-label="关闭"
            >
              ✕
            </button>

            <span className="text-[32px]" role="img" aria-hidden>
              🌻
            </span>

            <p className="mt-4 text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
              {SOURCE_LABELS[memory.source_type]} ·{" "}
              {formatDate(memory.bloomed_at)}
            </p>

            <h3 className="font-display mt-3 text-[26px] font-normal tracking-[-0.02em] text-foreground">
              {memory.title}
            </h3>

            <p className="mt-4 text-[15px] font-light leading-[1.8] text-muted">
              {memory.preview}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
