"use client";

interface StorySearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function StorySearch({ value, onChange }: StorySearchProps) {
  return (
    <div className="glass-surface flex items-center gap-3 rounded-2xl px-5 py-3">
      <span className="text-muted/50" aria-hidden>
        ⌕
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="搜索标题、内容或标签..."
        className="flex-1 bg-transparent text-[14px] font-light text-foreground placeholder:text-muted/40 focus:outline-none"
      />
    </div>
  );
}
