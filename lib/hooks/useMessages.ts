"use client";

import { useCallback, useEffect, useState } from "react";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import { readStorage, writeStorage } from "@/lib/storage/local";
import type { Message } from "@/lib/types/database";

function hoursAgo(hours: number): string {
  const date = new Date();
  date.setHours(date.getHours() - hours);
  return date.toISOString();
}

const SEED_MESSAGES: Message[] = [
  {
    id: "m1",
    couple_id: "local-couple",
    sender_id: "local-user-j",
    sender_name: "J",
    content: "今天路过花店，看到向日葵就想起你了。",
    created_at: hoursAgo(3),
  },
  {
    id: "m2",
    couple_id: "local-couple",
    sender_id: "local-user-m",
    sender_name: "M",
    content: "早点睡觉，不要太累了。明天见。",
    created_at: hoursAgo(8),
  },
  {
    id: "m3",
    couple_id: "local-couple",
    sender_id: "local-user-j",
    sender_name: "J",
    content: "想你了。",
    created_at: hoursAgo(22),
  },
  {
    id: "m4",
    couple_id: "local-couple",
    sender_id: "local-user-m",
    sender_name: "M",
    content: "记得吃饭。冰箱里有你喜欢的布丁。",
    created_at: hoursAgo(31),
  },
  {
    id: "m5",
    couple_id: "local-couple",
    sender_id: "local-user-j",
    sender_name: "J",
    content: "辛苦啦，今天也做得很好。",
    created_at: hoursAgo(48),
  },
];

function initMessages(): Message[] {
  const stored = readStorage<Message[] | null>(STORAGE_KEYS.messages, null);
  if (stored && stored.length > 0) return stored;
  writeStorage(STORAGE_KEYS.messages, SEED_MESSAGES);
  return SEED_MESSAGES;
}

export function useMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setMessages(initMessages());
    setLoaded(true);
  }, []);

  const persist = useCallback((next: Message[]) => {
    setMessages(next);
    writeStorage(STORAGE_KEYS.messages, next);
    window.dispatchEvent(new CustomEvent("himawari:data-changed"));
  }, []);

  const addMessage = useCallback(
    (content: string, senderName = "M") => {
      const message: Message = {
        id: crypto.randomUUID(),
        couple_id: "local-couple",
        sender_id: "local-user-m",
        sender_name: senderName,
        content,
        created_at: new Date().toISOString(),
      };
      persist([message, ...readStorage<Message[]>(STORAGE_KEYS.messages, [])]);
      return message;
    },
    [persist]
  );

  return { messages, loaded, addMessage };
}
