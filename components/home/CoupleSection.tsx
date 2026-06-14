"use client";

import { COUPLE } from "@/lib/mock/home";
import { getRelationshipDays } from "@/lib/utils";
import { MiniSunflower } from "./MiniSunflower";

export function CoupleSection() {
  const days = getRelationshipDays(COUPLE.relationshipStart);

  return (
    <section className="flex justify-center">
      <div
        className="flex items-center gap-6 rounded-full px-8 py-4 sm:gap-10 sm:px-12 sm:py-5"
        style={{
          background: "rgba(255, 253, 247, 0.55)",
          backdropFilter: "blur(40px) saturate(1.5)",
          WebkitBackdropFilter: "blur(40px) saturate(1.5)",
          border: "1px solid rgba(255, 255, 255, 0.75)",
          boxShadow:
            "0 8px 32px rgba(74, 74, 74, 0.05), 0 1px 2px rgba(232, 185, 49, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.7)",
        }}
      >
        <MiniSunflower />

        <div className="flex items-center gap-4 sm:gap-5">
          <span className="font-display text-[26px] font-light tracking-[0.1em] text-foreground sm:text-[32px]">
            {COUPLE.user1}
          </span>
          <span
            className="text-[16px] text-heart/80 sm:text-[18px]"
            aria-label="爱心"
          >
            ♥
          </span>
          <span className="font-display text-[26px] font-light tracking-[0.1em] text-foreground sm:text-[32px]">
            {COUPLE.user2}
          </span>
        </div>

        <div
          className="h-7 w-px bg-foreground/10"
          aria-hidden
        />

        <div>
          <p className="text-[10px] font-medium tracking-[0.24em] text-muted/80 uppercase">
            Together
          </p>
          <p className="mt-0.5 text-[14px] font-light text-foreground">
            <span className="font-display text-[20px] font-normal text-primary/90 sm:text-[22px]">
              {days}
            </span>
            <span className="ml-1.5 text-muted">天</span>
          </p>
        </div>
      </div>
    </section>
  );
}
