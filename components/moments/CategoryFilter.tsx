"use client";

import type { PhotoCategory } from "@/lib/types/database";
import { PHOTO_CATEGORY_LABELS } from "@/lib/types/database";

const CATEGORIES: (PhotoCategory | "all")[] = ["all", "daily", "date", "food"];

interface CategoryFilterProps {
  selected: PhotoCategory | "all";
  onSelect: (category: PhotoCategory | "all") => void;
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => onSelect(cat)}
          className={`rounded-full px-4 py-2 text-[12px] font-medium tracking-wide transition-all duration-300 ${
            selected === cat
              ? "bg-primary/15 text-foreground"
              : "text-muted hover:bg-foreground/5"
          }`}
        >
          {cat === "all" ? "全部" : PHOTO_CATEGORY_LABELS[cat]}
        </button>
      ))}
    </div>
  );
}
