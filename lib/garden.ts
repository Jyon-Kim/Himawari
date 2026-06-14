import type { Diary, GardenStat, Message, Photo } from "@/lib/types/database";
import { createGardenStat } from "@/lib/mock/seed";

export function syncGardenFromData(
  diaries: Diary[],
  photos: Photo[],
  messages: Message[]
): GardenStat[] {
  const stats: GardenStat[] = [];
  const seen = new Set<string>();

  for (const diary of diaries) {
    const key = `diary-${diary.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      stats.push(
        createGardenStat(
          "diary",
          diary.id,
          diary.title,
          diary.content.slice(0, 60),
          diary.created_at
        )
      );
    }
  }

  for (const photo of photos) {
    const key = `photo-${photo.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      stats.push(
        createGardenStat(
          "photo",
          photo.id,
          photo.caption || "一张照片",
          photo.caption || "记录了一个美好瞬间",
          photo.created_at
        )
      );
    }
  }

  for (const message of messages) {
    const key = `message-${message.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      stats.push(
        createGardenStat(
          "message",
          message.id,
          message.sender_name,
          message.content,
          message.created_at
        )
      );
    }
  }

  return stats.sort(
    (a, b) =>
      new Date(b.bloomed_at).getTime() - new Date(a.bloomed_at).getTime()
  );
}
