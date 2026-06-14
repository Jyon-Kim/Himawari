"use client";

import { formatMonthLabel } from "@/lib/utils/date";

interface MonthArchiveProps {
  months: string[];
  selected: string | null;
  onSelect: (month: string | null) => void;
}

export function MonthArchive({
  months,
  selected,
  onSelect,
}: MonthArchiveProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={`rounded-full px-4 py-2 text-[12px] font-medium tracking-wide transition-all duration-300 ${
          selected === null
            ? "bg-primary/15 text-foreground"
            : "text-muted hover:bg-foreground/5"
        }`}
      >
        全部
      </button>
      {months.map((month) => (
        <button
          key={month}
          type="button"
          onClick={() => onSelect(month)}
          className={`rounded-full px-4 py-2 text-[12px] font-medium tracking-wide transition-all duration-300 ${
            selected === month
              ? "bg-primary/15 text-foreground"
              : "text-muted hover:bg-foreground/5"
          }`}
        >
          {formatMonthLabel(month)}
        </button>
      ))}
    </div>
  );
}
