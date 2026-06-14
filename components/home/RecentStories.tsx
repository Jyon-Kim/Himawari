"use client";

import Link from "next/link";
import { useDiaries } from "@/lib/hooks/useDiaries";
import { formatDate } from "@/lib/utils/date";

export function RecentStories() {
  const { diaries, loaded } = useDiaries();
  const recent = diaries.slice(0, 3);

  return (
    <section>
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-[0.28em] text-muted uppercase">
            Story
          </p>
          <h2 className="font-display mt-2 text-[32px] font-light tracking-[-0.02em] text-foreground sm:text-[40px]">
            最近故事
          </h2>
        </div>
        <Link
          href="/story"
          className="text-[13px] font-light text-muted transition-colors hover:text-foreground"
        >
          查看全部 →
        </Link>
      </div>

      {!loaded ? (
        <div className="text-center text-muted">加载中...</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {recent.map((story) => (
            <Link key={story.id} href={`/story/${story.id}`} className="group">
              <article
                className="h-full overflow-hidden rounded-[24px] transition-all duration-500 group-hover:-translate-y-1"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(255,252,245,0.95) 0%, rgba(255,249,238,0.9) 100%)",
                  border: "1px solid rgba(232, 185, 49, 0.1)",
                  boxShadow:
                    "0 4px 20px rgba(74,74,74,0.04), inset 0 1px 0 rgba(255,255,255,0.8)",
                }}
              >
                <div className="p-7">
                  <time className="text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                    {formatDate(story.diary_date)}
                  </time>
                  <h3 className="font-display mt-3 text-[22px] font-normal leading-snug tracking-[-0.02em] text-foreground group-hover:text-primary/90">
                    {story.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[14px] font-light leading-relaxed text-muted">
                    {story.content.replace(/[#>*_\-\[\]]/g, "").slice(0, 80)}
                  </p>
                  <span className="mt-4 inline-block text-[12px] text-muted/60">
                    {story.author_name}
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
