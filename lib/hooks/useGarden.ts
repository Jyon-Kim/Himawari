"use client";

import { useCallback, useEffect, useState } from "react";
import { syncGardenFromData } from "@/lib/garden";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import { readStorage } from "@/lib/storage/local";
import type { Diary, GardenStat, Message, Photo } from "@/lib/types/database";

export function useGarden() {
  const [garden, setGarden] = useState<GardenStat[]>([]);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(() => {
    const diaries = readStorage<Diary[]>(STORAGE_KEYS.diaries, []);
    const photos = readStorage<Photo[]>(STORAGE_KEYS.photos, []);
    const messages = readStorage<Message[]>(STORAGE_KEYS.messages, []);
    setGarden(syncGardenFromData(diaries, photos, messages));
    setLoaded(true);
  }, []);

  useEffect(() => {
    refresh();
    const handler = () => refresh();
    window.addEventListener("himawari:data-changed", handler);
    return () => window.removeEventListener("himawari:data-changed", handler);
  }, [refresh]);

  return { garden, loaded, refresh };
}
