import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { DiaryEditor } from "@/components/story/DiaryEditor";

export default function NewDiary() {
  return (
    <AppShell>
      <main className="mx-auto max-w-[800px] px-6 pt-16 sm:px-10 sm:pt-20">
        <PageHeader
          label="Story"
          title="写下一页"
          description="今天的故事，留给未来的我们。"
        />
        <DiaryEditor />
      </main>
    </AppShell>
  );
}
