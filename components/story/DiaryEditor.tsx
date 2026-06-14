"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDiaries } from "@/lib/hooks/useDiaries";

interface DiaryEditorProps {
  mode?: "create" | "edit";
  initial?: {
    id: string;
    title: string;
    content: string;
    tags: string[];
    diary_date: string;
    image_urls: string[];
    author_name: string;
    author_id: string;
  };
}

export function DiaryEditor({ mode = "create", initial }: DiaryEditorProps) {
  const router = useRouter();
  const { addDiary, updateDiary } = useDiaries();

  const [title, setTitle] = useState(initial?.title ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [tagsInput, setTagsInput] = useState(initial?.tags.join(", ") ?? "");
  const [diaryDate, setDiaryDate] = useState(
    initial?.diary_date ?? new Date().toISOString().split("T")[0]
  );
  const [images, setImages] = useState<string[]>(initial?.image_urls ?? []);
  const [saving, setSaving] = useState(false);

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setSaving(true);
    const tags = tagsInput
      .split(/[,，]/)
      .map((t) => t.trim())
      .filter(Boolean);

    if (mode === "edit" && initial) {
      updateDiary(initial.id, {
        title: title.trim(),
        content: content.trim(),
        tags,
        diary_date: diaryDate,
        image_urls: images,
      });
      router.push(`/story/${initial.id}`);
    } else {
      const diary = addDiary({
        author_id: "local-user-m",
        author_name: "M",
        title: title.trim(),
        content: content.trim(),
        tags,
        diary_date: diaryDate,
        image_urls: images,
      });
      router.push(`/story/${diary.id}`);
    }
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="glass-surface-strong rounded-[32px] p-8 sm:p-10">
        <div className="space-y-6">
          <div>
            <label className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
              日期
            </label>
            <input
              type="date"
              value={diaryDate}
              onChange={(e) => setDiaryDate(e.target.value)}
              className="w-full rounded-xl border border-primary/10 bg-background/50 px-4 py-3 text-[14px] font-light text-foreground focus:border-primary/30 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
              标题
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="今天发生了什么..."
              className="font-display w-full bg-transparent text-[28px] font-light tracking-[-0.02em] text-foreground placeholder:text-muted/30 focus:outline-none sm:text-[32px]"
            />
          </div>

          <div>
            <label className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
              正文 · 支持 Markdown
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="慢慢写，不着急..."
              rows={12}
              className="w-full resize-none rounded-xl border border-primary/8 bg-background/30 px-5 py-4 text-[15px] font-light leading-[1.85] text-foreground placeholder:text-muted/30 focus:border-primary/20 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
              标签
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="日常, 美食, 旅行"
              className="w-full rounded-xl border border-primary/8 bg-background/30 px-4 py-3 text-[14px] font-light text-foreground placeholder:text-muted/30 focus:border-primary/20 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-3 block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
              图片
            </label>
            <div className="flex flex-wrap gap-3">
              {images.map((src, i) => (
                <div
                  key={i}
                  className="group relative h-24 w-24 overflow-hidden rounded-xl"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    ×
                  </button>
                </div>
              ))}
              <label className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-xl border border-dashed border-primary/20 text-muted/50 transition-colors hover:border-primary/40 hover:text-primary/60">
                <span className="text-2xl">+</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-full px-6 py-3 text-[13px] font-medium text-muted transition-colors hover:text-foreground"
        >
          取消
        </button>
        <button
          type="submit"
          disabled={saving || !title.trim() || !content.trim()}
          className="rounded-full bg-primary/15 px-8 py-3 text-[13px] font-medium text-foreground transition-all hover:bg-primary/25 disabled:opacity-40"
        >
          {saving ? "保存中..." : mode === "edit" ? "保存修改" : "写入日记"}
        </button>
      </div>
    </form>
  );
}
