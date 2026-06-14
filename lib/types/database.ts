export type PhotoCategory = "daily" | "date" | "food";

export type GardenSourceType = "diary" | "photo" | "message" | "mood";

export interface Profile {
  id: string;
  email: string;
  display_name: string;
  avatar_url: string | null;
  couple_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Couple {
  id: string;
  invite_code: string;
  relationship_start_date: string;
  user1_id: string;
  user2_id: string | null;
  created_at: string;
}

export interface Diary {
  id: string;
  couple_id: string;
  author_id: string;
  author_name: string;
  title: string;
  content: string;
  tags: string[];
  diary_date: string;
  image_urls: string[];
  created_at: string;
  updated_at: string;
}

export interface Photo {
  id: string;
  couple_id: string;
  uploader_id: string;
  uploader_name: string;
  storage_path: string;
  caption: string;
  category: PhotoCategory;
  height: number;
  created_at: string;
}

export interface Message {
  id: string;
  couple_id: string;
  sender_id: string;
  sender_name: string;
  content: string;
  created_at: string;
}

export interface MoodRecord {
  id: string;
  couple_id: string;
  user_id: string;
  user_name: string;
  mood: string;
  emoji: string;
  record_date: string;
  created_at: string;
}

export interface GardenStat {
  id: string;
  couple_id: string;
  source_type: GardenSourceType;
  source_id: string;
  title: string;
  preview: string;
  position_x: number;
  position_y: number;
  bloomed_at: string;
}

export interface Anniversary {
  id: string;
  couple_id: string;
  title: string;
  anniversary_date: string;
  is_auto: boolean;
  created_at: string;
}

export interface Memory {
  id: string;
  couple_id: string;
  title: string;
  description: string | null;
  memory_date: string;
  memory_type: string;
  related_photo_ids: string[];
  related_diary_ids: string[];
  created_at: string;
}

export const PHOTO_CATEGORY_LABELS: Record<PhotoCategory, string> = {
  daily: "日常",
  date: "约会",
  food: "美食",
};
