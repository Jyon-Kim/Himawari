"use client";

import { useParams } from "next/navigation";
import { DiaryDetail } from "@/components/story/DiaryDetail";
import { AppShell } from "@/components/layout/AppShell";
import { useDiaries } from "@/lib/hooks/useDiaries";
import Link from "next/link";

export default function DiaryPage() {
  const params = useParams();
  const id = params.id as string;
  const { getDiary, loaded } = useDiaries();
  const diary = getDiary(id);

  if (!loaded) {
    return (
      <AppShell>
        <main className="flex min-h-[50vh] items-center justify-center text-muted">
          翻开日记中...
        </main>
      </AppShell>
    );
  }

  if (!diary) {
    return (
      <AppShell>
        <main className="mx-auto max-w-[800px] px-6 pt-20 text-center">
          <p className="font-display text-xl text-muted">找不到这篇日记</p>
          <Link
            href="/story"
            className="mt-4 inline-block text-[13px] text-primary"
          >
            返回日记
          </Link>
        </main>
      </AppShell>
    );
  }

  return <DiaryDetail diary={diary} />;
}
