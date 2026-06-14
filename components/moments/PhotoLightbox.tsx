"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Photo } from "@/lib/types/database";
import { PHOTO_CATEGORY_LABELS } from "@/lib/types/database";
import { PhotoPlaceholder } from "@/components/home/PhotoPlaceholder";
import type { PhotoPlaceholderVariant } from "@/lib/mock/home";

const VARIANTS: PhotoPlaceholderVariant[] = [
  "cream",
  "warm",
  "golden",
  "sage",
  "blush",
  "honey",
];

interface PhotoLightboxProps {
  photo: Photo | null;
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onDelete: (id: string) => void;
  onUpdateCaption: (id: string, caption: string) => void;
}

export function PhotoLightbox({
  photo,
  index,
  onClose,
  onPrev,
  onNext,
  onDelete,
  onUpdateCaption,
}: PhotoLightboxProps) {
  if (!photo) return null;

  const variant = VARIANTS[index % VARIANTS.length];
  const hasImage = photo.storage_path.length > 0;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />

        <motion.div
          className="relative z-10 mx-4 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px]"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/3] max-h-[60vh] w-full overflow-hidden bg-background">
            {hasImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo.storage_path}
                alt={photo.caption}
                className="h-full w-full object-contain"
              />
            ) : (
              <PhotoPlaceholder variant={variant} />
            )}
          </div>

          <div className="glass-surface-strong p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
                {PHOTO_CATEGORY_LABELS[photo.category]} · {photo.uploader_name}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="text-muted transition-colors hover:text-foreground"
                aria-label="关闭"
              >
                ✕
              </button>
            </div>

            <textarea
              defaultValue={photo.caption}
              onBlur={(e) => onUpdateCaption(photo.id, e.target.value)}
              placeholder="添加描述..."
              rows={2}
              className="mt-4 w-full resize-none bg-transparent text-[15px] font-light leading-relaxed text-foreground placeholder:text-muted/40 focus:outline-none"
            />

            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onPrev}
                  className="rounded-full px-4 py-2 text-[13px] text-muted transition-colors hover:text-foreground"
                >
                  ← 上一张
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="rounded-full px-4 py-2 text-[13px] text-muted transition-colors hover:text-foreground"
                >
                  下一张 →
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (confirm("确定删除这张照片吗？")) {
                    onDelete(photo.id);
                    onClose();
                  }
                }}
                className="rounded-full px-4 py-2 text-[13px] text-muted transition-colors hover:text-red-400/80"
              >
                删除
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
