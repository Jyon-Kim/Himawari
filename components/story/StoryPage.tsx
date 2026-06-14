"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { useDiaries } from "@/lib/hooks/useDiaries";
import { getYearMonth } from "@/lib/utils/date";
import { MonthArchive } from "./MonthArchive";
import { StorySearch } from "./StorySearch";
import { StoryTimeline } from "./StoryTimeline";

export function StoryPage() {
  const { diaries, loaded } = useDiaries();
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);

  const months = useMemo(() => {
    const set = new Set(diaries.map((d) => getYearMonth(d.diary_date)));
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [diaries]);

  const filtered = useMemo(() => {
    let result = diaries;
    if (selectedMonth) {
      result = result.filter(
        (d) => getYearMonth(d.diary_date) === selectedMonth
      );
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.content.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return result;
  }, [diaries, search, selectedMonth]);

  return (
    <AppShell>
      <main className="mx-auto max-w-[1200px] px-6 pt-16 sm:px-10 sm:pt-20">
        <PageHeader
          label="Story"
          title="我们的日记"
          description="一本共同书写的纸质日记。慢慢翻，慢慢读。"
          action={
            <Link
              href="/story/new"
              className="inline-flex items-center gap-2 rounded-full bg-primary/12 px-6 py-3 text-[13px] font-medium text-foreground transition-all hover:bg-primary/20"
            >
              <span>✎</span>
              <span>写日记</span>
            </Link>
          }
        />

        <div className="mb-10 space-y-5">
          <StorySearch value={search} onChange={setSearch} />
          <MonthArchive
            months={months}
            selected={selectedMonth}
            onSelect={setSelectedMonth}
          />
        </div>

        {loaded ? (
          <StoryTimeline diaries={filtered} />
        ) : (
          <div className="flex min-h-[200px] items-center justify-center text-muted">
            翻开日记中...
          </div>
        )}
      </main>
    </AppShell>
  );
}
