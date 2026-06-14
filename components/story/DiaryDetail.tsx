"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { useDiaries } from "@/lib/hooks/useDiaries";
import type { Diary } from "@/lib/types/database";
import { formatDate } from "@/lib/utils/date";

interface DiaryDetailProps {
  diary: Diary;
}

export function DiaryDetail({ diary }: DiaryDetailProps) {
  const router = useRouter();
  const { deleteDiary } = useDiaries();

  function handleDelete() {
    if (confirm("确定要删除这篇日记吗？")) {
      deleteDiary(diary.id);
      router.push("/story");
    }
  }

  return (
    <AppShell>
      <main className="mx-auto max-w-[800px] px-6 pt-16 sm:px-10 sm:pt-20">
        <Link
          href="/story"
          className="mb-10 inline-flex items-center gap-2 text-[13px] font-light text-muted transition-colors hover:text-foreground"
        >
          ← 返回日记
        </Link>

        <article
          className="overflow-hidden rounded-[32px]"
          style={{
            background:
              "linear-gradient(145deg, rgba(255,252,245,0.98) 0%, rgba(255,249,238,0.95) 100%)",
            border: "1px solid rgba(232, 185, 49, 0.1)",
            boxShadow:
              "0 8px 40px rgba(74,74,74,0.05), inset 0 1px 0 rgba(255,255,255,0.9)",
          }}
        >
          {diary.image_urls.length > 0 && (
            <div className="space-y-2 p-4 sm:p-6">
              {diary.image_urls.map((src, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-[20px]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    className="w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="px-8 py-10 sm:px-12 sm:py-14">
            <div className="flex items-center justify-between gap-4">
              <time className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
                {formatDate(diary.diary_date)}
              </time>
              <span className="font-display text-[15px] tracking-[0.08em] text-muted">
                {diary.author_name}
              </span>
            </div>

            <h1 className="font-display mt-6 text-[36px] font-normal leading-[1.15] tracking-[-0.03em] text-foreground sm:text-[44px]">
              {diary.title}
            </h1>

            {diary.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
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

            <div className="mt-10 border-t border-primary/8 pt-10">
              <MarkdownContent content={diary.content} />
            </div>
          </div>
        </article>

        <div className="mt-8 flex justify-end gap-4">
          <Link
            href={`/story/${diary.id}/edit`}
            className="rounded-full px-5 py-2.5 text-[13px] text-muted transition-colors hover:text-foreground"
          >
            编辑
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-full px-5 py-2.5 text-[13px] text-muted transition-colors hover:text-red-400/80"
          >
            删除
          </button>
        </div>
      </main>
    </AppShell>
  );
}
