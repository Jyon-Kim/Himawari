"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { formatDate } from "@/lib/utils";

interface MagazineStoryCardProps {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  tags: string[];
  coverImage: string;
  featured?: boolean;
}

export function MagazineStoryCard({
  title,
  excerpt,
  date,
  author,
  tags,
  coverImage,
  featured = false,
}: MagazineStoryCardProps) {
  return (
    <motion.article
      className={`group relative cursor-pointer overflow-hidden rounded-[24px] ${
        featured ? "md:col-span-2" : ""
      }`}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`relative overflow-hidden ${
          featured ? "aspect-[21/9] sm:aspect-[2.4/1]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 1200px"
              : "(max-width: 768px) 100vw, 580px"
          }
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      </div>

      <div className="glass-surface-strong absolute right-4 bottom-4 left-4 rounded-[20px] p-6 sm:right-6 sm:bottom-6 sm:left-6 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <time className="text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
            {formatDate(date)}
          </time>
          <span className="text-[11px] tracking-[0.08em] text-muted">
            {author}
          </span>
        </div>

        <h3
          className={`font-display mt-3 font-normal leading-[1.2] tracking-[-0.02em] text-foreground ${
            featured ? "text-[26px] sm:text-[32px]" : "text-[22px] sm:text-[26px]"
          }`}
        >
          {title}
        </h3>

        <p className="mt-2 line-clamp-2 text-[14px] font-light leading-[1.7] text-muted">
          {excerpt}
        </p>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-primary/12 px-3 py-1 text-[11px] font-medium tracking-wide text-primary/90"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
