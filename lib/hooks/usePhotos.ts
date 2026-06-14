"use client";

import { useCallback, useEffect, useState } from "react";
import { SEED_PHOTOS } from "@/lib/mock/seed";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import { readStorage, writeStorage } from "@/lib/storage/local";
import type { Photo, PhotoCategory } from "@/lib/types/database";

function initPhotos(): Photo[] {
  const stored = readStorage<Photo[] | null>(STORAGE_KEYS.photos, null);
  if (stored && stored.length > 0) return stored;
  writeStorage(STORAGE_KEYS.photos, SEED_PHOTOS);
  return SEED_PHOTOS;
}

export function usePhotos() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setPhotos(initPhotos());
    setLoaded(true);
  }, []);

  const persist = useCallback((next: Photo[]) => {
    setPhotos(next);
    writeStorage(STORAGE_KEYS.photos, next);
    window.dispatchEvent(new CustomEvent("himawari:data-changed"));
  }, []);

  const addPhoto = useCallback(
    (data: {
      storage_path: string;
      caption: string;
      category: PhotoCategory;
      height: number;
      uploader_name: string;
    }) => {
      const photo: Photo = {
        id: crypto.randomUUID(),
        couple_id: "local-couple",
        uploader_id: "local-user-m",
        uploader_name: data.uploader_name,
        storage_path: data.storage_path,
        caption: data.caption,
        category: data.category,
        height: data.height,
        created_at: new Date().toISOString(),
      };
      persist([photo, ...readStorage<Photo[]>(STORAGE_KEYS.photos, [])]);
      return photo;
    },
    [persist]
  );

  const updatePhoto = useCallback(
    (id: string, data: Partial<Photo>) => {
      const current = readStorage<Photo[]>(STORAGE_KEYS.photos, []);
      persist(current.map((p) => (p.id === id ? { ...p, ...data } : p)));
    },
    [persist]
  );

  const deletePhoto = useCallback(
    (id: string) => {
      const current = readStorage<Photo[]>(STORAGE_KEYS.photos, []);
      persist(current.filter((p) => p.id !== id));
    },
    [persist]
  );

  return { photos, loaded, addPhoto, updatePhoto, deletePhoto };
}
