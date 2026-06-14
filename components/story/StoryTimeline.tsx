"use client";

import type { Diary } from "@/lib/types/database";
import { formatMonthLabel, groupByMonth } from "@/lib/utils/date";
import { DiaryTimelineCard } from "./DiaryTimelineCard";

interface StoryTimelineProps {
  diaries: Diary[];
}

export function StoryTimeline({ diaries }: StoryTimelineProps) {
  const grouped = groupByMonth(diaries);

  if (diaries.length === 0) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
        <p className="font-display text-[22px] font-light text-muted/60">
          这本日记还是空白的
        </p>
        <p className="mt-2 text-[13px] font-light text-muted/40">
          写下第一篇，开始共同书写的故事
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      <div
        className="absolute top-0 bottom-0 left-[7px] w-px sm:left-[11px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(232,185,49,0.3) 0%, rgba(232,185,49,0.05) 100%)",
        }}
        aria-hidden
      />

      <div className="space-y-16">
        {Array.from(grouped.entries()).map(([month, items]) => (
          <section key={month}>
            <div className="mb-8 flex items-center gap-4 pl-0 sm:pl-2">
              <div
                className="relative z-10 h-[15px] w-[15px] rounded-full border-2 border-primary/40 bg-background sm:h-[23px] sm:w-[23px]"
                aria-hidden
              />
              <h2 className="font-display text-[22px] font-light tracking-[-0.01em] text-foreground sm:text-[26px]">
                {formatMonthLabel(month)}
              </h2>
            </div>

            <div className="space-y-6 pl-8 sm:space-y-8 sm:pl-12">
              {items.map((diary, index) => (
                <DiaryTimelineCard
                  key={diary.id}
                  diary={diary}
                  index={index}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
