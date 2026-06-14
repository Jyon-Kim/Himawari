export const COUPLE = {
  user1: "M",
  user2: "J",
  relationshipStart: "2024-06-10",
};

export const RECENT_STORIES = [
  {
    id: "1",
    title: "一起去吃烤肉",
    excerpt:
      "今天天气很好，我们去了那家一直想去的小馆子。炭火的味道，还有你笑起来的样子，都让我想把这个下午永远留住。",
    date: "2026-06-08",
    author: "M",
    tags: ["美食", "日常"],
    coverImage:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "2",
    title: "雨天的午后",
    excerpt:
      "窗外下着雨，窝在沙发上看了一部老电影。你说，这样的时光真好。",
    date: "2026-06-05",
    author: "J",
    tags: ["日常"],
    coverImage:
      "https://images.unsplash.com/photo-1515694346937-94d85e41e6fb?w=800&q=80&auto=format&fit=crop",
    featured: false,
  },
  {
    id: "3",
    title: "向日葵花田",
    excerpt:
      "终于去了那片花田。金色的花海里，你回头看我——私はあなただけを見つめる。",
    date: "2026-06-01",
    author: "M",
    tags: ["旅行", "向日葵"],
    coverImage:
      "https://images.unsplash.com/photo-1597847405955-badafb848376?w=800&q=80&auto=format&fit=crop",
    featured: false,
  },
];

export type PhotoPlaceholderVariant =
  | "cream"
  | "warm"
  | "golden"
  | "sage"
  | "blush"
  | "honey";

export const RECENT_PHOTOS: {
  id: string;
  height: number;
  variant: PhotoPlaceholderVariant;
}[] = [
  { id: "1", height: 340, variant: "golden" },
  { id: "2", height: 260, variant: "cream" },
  { id: "3", height: 400, variant: "warm" },
  { id: "4", height: 280, variant: "sage" },
  { id: "5", height: 360, variant: "honey" },
  { id: "6", height: 300, variant: "blush" },
  { id: "7", height: 320, variant: "cream" },
  { id: "8", height: 380, variant: "warm" },
];

export interface Message {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

function hoursAgo(hours: number): string {
  const date = new Date();
  date.setHours(date.getHours() - hours);
  return date.toISOString();
}

export const MESSAGES: Message[] = [
  {
    id: "1",
    author: "J",
    content: "今天路过花店，看到向日葵就想起你了。",
    createdAt: hoursAgo(3),
  },
  {
    id: "2",
    author: "M",
    content: "早点睡觉，不要太累了。明天见。",
    createdAt: hoursAgo(8),
  },
  {
    id: "3",
    author: "J",
    content: "想你了。",
    createdAt: hoursAgo(22),
  },
  {
    id: "4",
    author: "M",
    content: "记得吃饭。冰箱里有你喜欢的布丁。",
    createdAt: hoursAgo(31),
  },
  {
    id: "5",
    author: "J",
    content: "辛苦啦，今天也做得很好。",
    createdAt: hoursAgo(48),
  },
  {
    id: "6",
    author: "M",
    content: "窗外的雨停了，天空很好看。",
    createdAt: hoursAgo(60),
  },
  {
    id: "7",
    author: "J",
    content: "晚安。做个好梦。",
    createdAt: hoursAgo(68),
  },
];
