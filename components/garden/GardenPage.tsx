"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { useGarden } from "@/lib/hooks/useGarden";
import type { GardenStat } from "@/lib/types/database";
import { MemoryPopup } from "./MemoryPopup";
import { SunflowerField } from "./SunflowerField";

export function GardenPage() {
  const { garden, loaded } = useGarden();
  const [selected, setSelected] = useState<GardenStat | null>(null);

  return (
    <AppShell>
      <main className="mx-auto max-w-[1200px] px-6 pt-16 sm:px-10 sm:pt-20">
        <PageHeader
          label="Garden"
          title="向日葵花园"
          description="每一朵向日葵，都是一个被珍藏的回忆。没有等级，没有任务，只有温柔。"
        />

        <div className="mb-8 flex items-center justify-center gap-8 text-center">
          <div>
            <p className="font-display text-[36px] font-normal text-primary sm:text-[44px]">
              {loaded ? garden.length : "—"}
            </p>
            <p className="mt-1 text-[11px] tracking-[0.2em] text-muted uppercase">
              朵向日葵
            </p>
          </div>
        </div>

        {loaded ? (
          <SunflowerField garden={garden} onSelect={setSelected} />
        ) : (
          <div className="flex min-h-[400px] items-center justify-center text-muted">
            花园苏醒中...
          </div>
        )}
      </main>

      <MemoryPopup memory={selected} onClose={() => setSelected(null)} />
    </AppShell>
  );
}
