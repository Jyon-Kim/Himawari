"use client";

import { useCallback, useEffect, useState } from "react";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import { readStorage, writeStorage } from "@/lib/storage/local";
import { SEED_DIARIES } from "@/lib/mock/seed";
import type { Diary } from "@/lib/types/database";

function initDiaries(): Diary[] {
  const stored = readStorage<Diary[] | null>(STORAGE_KEYS.diaries, null);
  if (stored && stored.length > 0) return stored;
  writeStorage(STORAGE_KEYS.diaries, SEED_DIARIES);
  return SEED_DIARIES;
}

export function useDiaries() {
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setDiaries(initDiaries());
    setLoaded(true);
  }, []);

  const persist = useCallback((next: Diary[]) => {
    setDiaries(next);
    writeStorage(STORAGE_KEYS.diaries, next);
    window.dispatchEvent(new CustomEvent("himawari:data-changed"));
  }, []);

  const addDiary = useCallback(
    (data: Omit<Diary, "id" | "created_at" | "updated_at" | "couple_id">) => {
      const now = new Date().toISOString();
      const diary: Diary = {
        ...data,
        id: crypto.randomUUID(),
        couple_id: "local-couple",
        created_at: now,
        updated_at: now,
      };
      persist([diary, ...readStorage<Diary[]>(STORAGE_KEYS.diaries, [])]);
      return diary;
    },
    [persist]
  );

  const updateDiary = useCallback(
    (id: string, data: Partial<Diary>) => {
      const current = readStorage<Diary[]>(STORAGE_KEYS.diaries, []);
      const next = current.map((d) =>
        d.id === id
          ? { ...d, ...data, updated_at: new Date().toISOString() }
          : d
      );
      persist(next);
    },
    [persist]
  );

  const deleteDiary = useCallback(
    (id: string) => {
      const current = readStorage<Diary[]>(STORAGE_KEYS.diaries, []);
      persist(current.filter((d) => d.id !== id));
    },
    [persist]
  );

  const getDiary = useCallback((id: string) => {
    return readStorage<Diary[]>(STORAGE_KEYS.diaries, []).find(
      (d) => d.id === id
    );
  }, []);

  return {
    diaries,
    loaded,
    addDiary,
    updateDiary,
    deleteDiary,
    getDiary,
  };
}
