"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePhotos } from "@/lib/hooks/usePhotos";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import type { PhotoPlaceholderVariant } from "@/lib/mock/home";

const VARIANTS: PhotoPlaceholderVariant[] = [
  "cream",
  "warm",
  "golden",
  "sage",
  "blush",
  "honey",
];

export function RecentPhotos() {
  const { photos, loaded } = usePhotos();
  const recent = photos.slice(0, 6);

  return (
    <section>
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-[0.28em] text-muted uppercase">
            Moments
          </p>
          <h2 className="font-display mt-2 text-[32px] font-light tracking-[-0.02em] text-foreground sm:text-[40px]">
            最近照片
          </h2>
        </div>
        <Link
          href="/moments"
          className="text-[13px] font-light text-muted transition-colors hover:text-foreground"
        >
          查看全部 →
        </Link>
      </div>

      {!loaded ? (
        <div className="text-center text-muted">加载中...</div>
      ) : (
        <div className="masonry-grid">
          {recent.map((photo, index) => {
            const variant = VARIANTS[index % VARIANTS.length];
            const hasImage = photo.storage_path.length > 0;

            return (
              <motion.div
                key={photo.id}
                className="masonry-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link href="/moments">
                  <figure
                    className="group relative overflow-hidden rounded-[20px] ring-1 ring-foreground/[0.04]"
                    style={{ height: photo.height }}
                  >
                    {hasImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={photo.storage_path}
                        alt={photo.caption}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <PhotoPlaceholder variant={variant} />
                    )}
                    <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/[0.03]" />
                  </figure>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
