"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { DiaryEditor } from "@/components/story/DiaryEditor";
import { useDiaries } from "@/lib/hooks/useDiaries";

export default function EditDiary() {
  const params = useParams();
  const id = params.id as string;
  const { getDiary, loaded } = useDiaries();
  const diary = getDiary(id);

  if (!loaded) {
    return (
      <AppShell>
        <main className="flex min-h-[50vh] items-center justify-center text-muted">
          加载中...
        </main>
      </AppShell>
    );
  }

  if (!diary) {
    return (
      <AppShell>
        <main className="mx-auto max-w-[800px] px-6 pt-20 text-center">
          <p className="font-display text-xl text-muted">找不到这篇日记</p>
          <Link href="/story" className="mt-4 inline-block text-[13px] text-primary">
            返回日记
          </Link>
        </main>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <main className="mx-auto max-w-[800px] px-6 pt-16 sm:px-10 sm:pt-20">
        <PageHeader label="Story" title="编辑日记" />
        <DiaryEditor
          mode="edit"
          initial={{
            id: diary.id,
            title: diary.title,
            content: diary.content,
            tags: diary.tags,
            diary_date: diary.diary_date,
            image_urls: diary.image_urls,
            author_name: diary.author_name,
            author_id: diary.author_id,
          }}
        />
      </main>
    </AppShell>
  );
}
