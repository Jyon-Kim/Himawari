"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useMessages } from "@/lib/hooks/useMessages";
import { formatMessageTime, isWithinHours } from "@/lib/utils/date";

export function MessageBoard() {
  const { messages, addMessage } = useMessages();
  const [input, setInput] = useState("");

  const recentMessages = useMemo(
    () =>
      messages
        .filter((m) => isWithinHours(new Date(m.created_at), 72))
        .sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        ),
    [messages]
  );

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed) return;
    addMessage(trimmed);
    setInput("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <section>
      <SectionHeader label="Messages" title="留言" />

      <div className="glass-surface-strong flex min-h-[600px] w-full flex-col overflow-hidden rounded-[32px]">
        <div className="flex-1 overflow-y-auto px-8 py-8 sm:px-10 sm:py-10">
          {recentMessages.length === 0 ? (
            <div className="flex h-full min-h-[400px] flex-col items-center justify-center text-center">
              <p className="font-display text-[20px] font-light text-muted/60">
                还没有留言
              </p>
              <p className="mt-2 text-[13px] font-light text-muted/40">
                给未来的彼此，留下第一句话
              </p>
            </div>
          ) : (
            <div className="flex flex-col">
              {recentMessages.map((message, index) => (
                <div key={message.id}>
                  <motion.article
                    className="py-7 first:pt-0 last:pb-0"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-6">
                      <span className="font-display text-[18px] font-normal tracking-[0.06em] text-foreground/85">
                        {message.sender_name}
                      </span>
                      <time
                        className="shrink-0 text-[11px] font-light tracking-[0.06em] text-muted/70"
                        dateTime={message.created_at}
                      >
                        {formatMessageTime(new Date(message.created_at))}
                      </time>
                    </div>

                    <p className="mt-3 text-[15px] font-light leading-[1.85] tracking-[0.01em] text-foreground/75">
                      {message.content}
                    </p>
                  </motion.article>

                  {index < recentMessages.length - 1 && (
                    <div
                      className="h-px w-full"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 0%, rgba(232,185,49,0.15) 20%, rgba(232,185,49,0.15) 80%, transparent 100%)",
                      }}
                      aria-hidden
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-primary/8 bg-background/30 px-6 py-5 sm:px-8 sm:py-6">
          <div className="flex items-end gap-4">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="想对TA说些什么..."
              rows={1}
              className="max-h-[120px] min-h-[44px] flex-1 resize-none bg-transparent text-[15px] font-light leading-[1.6] text-foreground placeholder:text-muted/45 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={!input.trim()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/12 text-[20px] transition-all duration-300 hover:bg-primary/20 disabled:opacity-30"
              aria-label="发送留言"
            >
              🌻
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
