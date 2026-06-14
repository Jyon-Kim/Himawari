"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Diary } from "@/lib/types/database";
import { formatDate } from "@/lib/utils/date";

interface DiaryTimelineCardProps {
  diary: Diary;
  index: number;
}

export function DiaryTimelineCard({ diary, index }: DiaryTimelineCardProps) {
  const excerpt = diary.content.replace(/[#>*_\-\[\]]/g, "").slice(0, 120);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link href={`/story/${diary.id}`} className="group block">
        <div
          className="overflow-hidden rounded-[24px] transition-all duration-500 group-hover:-translate-y-1"
          style={{
            background:
              "linear-gradient(145deg, rgba(255,252,245,0.95) 0%, rgba(255,249,238,0.9) 100%)",
            border: "1px solid rgba(232, 185, 49, 0.1)",
            boxShadow:
              "0 4px 20px rgba(74,74,74,0.04), inset 0 1px 0 rgba(255,255,255,0.8)",
          }}
        >
          {diary.image_urls.length > 0 && (
            <div className="relative aspect-[2.2/1] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={diary.image_urls[0]}
                alt=""
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          )}

          <div className="p-7 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <time className="text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                {formatDate(diary.diary_date)}
              </time>
              <span className="font-display text-[14px] tracking-[0.08em] text-muted">
                {diary.author_name}
              </span>
            </div>

            <h3 className="font-display mt-4 text-[24px] font-normal leading-[1.25] tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary/90 sm:text-[28px]">
              {diary.title}
            </h3>

            <p className="mt-3 line-clamp-2 text-[14px] font-light leading-[1.8] text-muted">
              {excerpt}
            </p>

            {diary.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {diary.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium text-primary/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
