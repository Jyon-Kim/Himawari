import type { Diary, GardenStat, Photo } from "@/lib/types/database";

const COUPLE_ID = "local-couple";
const USER_M = "local-user-m";

export const SEED_DIARIES: Diary[] = [
  {
    id: "d1",
    couple_id: COUPLE_ID,
    author_id: USER_M,
    author_name: "M",
    title: "一起去吃烤肉",
    content:
      "今天天气很好，我们去了那家一直想去的小馆子。\n\n炭火的味道，还有你笑起来的样子，都让我想把这个下午永远留住。\n\n> 私はあなただけを見つめる",
    tags: ["美食", "日常"],
    diary_date: "2026-06-08",
    image_urls: [],
    created_at: "2026-06-08T18:30:00.000Z",
    updated_at: "2026-06-08T18:30:00.000Z",
  },
  {
    id: "d2",
    couple_id: COUPLE_ID,
    author_id: "local-user-j",
    author_name: "J",
    title: "雨天的午后",
    content:
      "窗外下着雨，窝在沙发上看了一部老电影。\n\n你说，这样的时光真好。我想，**是的，真的很好。**",
    tags: ["日常"],
    diary_date: "2026-06-05",
    image_urls: [],
    created_at: "2026-06-05T15:00:00.000Z",
    updated_at: "2026-06-05T15:00:00.000Z",
  },
  {
    id: "d3",
    couple_id: COUPLE_ID,
    author_id: USER_M,
    author_name: "M",
    title: "向日葵花田",
    content:
      "终于去了那片花田。金色的花海里，你回头看我。\n\n金色的风，金色的你。",
    tags: ["旅行", "向日葵"],
    diary_date: "2026-06-01",
    image_urls: [],
    created_at: "2026-06-01T10:00:00.000Z",
    updated_at: "2026-06-01T10:00:00.000Z",
  },
  {
    id: "d4",
    couple_id: COUPLE_ID,
    author_id: USER_M,
    author_name: "M",
    title: "五月的小确幸",
    content: "五月最后一天，一起喝了杯热可可。简单，但刚刚好。",
    tags: ["日常"],
    diary_date: "2026-05-31",
    image_urls: [],
    created_at: "2026-05-31T20:00:00.000Z",
    updated_at: "2026-05-31T20:00:00.000Z",
  },
];

export const SEED_PHOTOS: Photo[] = [
  {
    id: "p1",
    couple_id: COUPLE_ID,
    uploader_id: USER_M,
    uploader_name: "M",
    storage_path: "",
    caption: "",
    category: "date",
    height: 340,
    created_at: "2026-06-07T12:00:00.000Z",
  },
  {
    id: "p2",
    couple_id: COUPLE_ID,
    uploader_id: "local-user-j",
    uploader_name: "J",
    storage_path: "",
    caption: "",
    category: "food",
    height: 280,
    created_at: "2026-06-06T12:00:00.000Z",
  },
  {
    id: "p3",
    couple_id: COUPLE_ID,
    uploader_id: USER_M,
    uploader_name: "M",
    storage_path: "",
    caption: "",
    category: "daily",
    height: 360,
    created_at: "2026-06-04T12:00:00.000Z",
  },
  {
    id: "p4",
    couple_id: COUPLE_ID,
    uploader_id: "local-user-j",
    uploader_name: "J",
    storage_path: "",
    caption: "",
    category: "date",
    height: 300,
    created_at: "2026-06-02T12:00:00.000Z",
  },
  {
    id: "p5",
    couple_id: COUPLE_ID,
    uploader_id: USER_M,
    uploader_name: "M",
    storage_path: "",
    caption: "",
    category: "food",
    height: 260,
    created_at: "2026-05-30T12:00:00.000Z",
  },
  {
    id: "p6",
    couple_id: COUPLE_ID,
    uploader_id: "local-user-j",
    uploader_name: "J",
    storage_path: "",
    caption: "",
    category: "daily",
    height: 400,
    created_at: "2026-05-28T12:00:00.000Z",
  },
];

export function generateGardenPosition(seed: string): {
  x: number;
  y: number;
} {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const x = 8 + (Math.abs(hash) % 84);
  const y = 10 + (Math.abs(hash >> 8) % 75);
  return { x, y };
}

export function createGardenStat(
  sourceType: GardenStat["source_type"],
  sourceId: string,
  title: string,
  preview: string,
  bloomedAt: string
): GardenStat {
  const pos = generateGardenPosition(sourceId);
  return {
    id: `g-${sourceType}-${sourceId}`,
    couple_id: COUPLE_ID,
    source_type: sourceType,
    source_id: sourceId,
    title,
    preview,
    position_x: pos.x,
    position_y: pos.y,
    bloomed_at: bloomedAt,
  };
}
