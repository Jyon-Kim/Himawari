"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { PhotoPlaceholder } from "@/components/home/PhotoPlaceholder";
import type { PhotoPlaceholderVariant } from "@/lib/mock/home";
import { usePhotos } from "@/lib/hooks/usePhotos";
import type { Photo, PhotoCategory } from "@/lib/types/database";
import { CategoryFilter } from "./CategoryFilter";
import { PhotoLightbox } from "./PhotoLightbox";

const VARIANTS: PhotoPlaceholderVariant[] = [
  "cream",
  "warm",
  "golden",
  "sage",
  "blush",
  "honey",
];

export function MomentsPage() {
  const { photos, loaded, addPhoto, updatePhoto, deletePhoto } = usePhotos();
  const [category, setCategory] = useState<PhotoCategory | "all">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploadCategory, setUploadCategory] = useState<PhotoCategory>("daily");

  const filtered = useMemo(() => {
    if (category === "all") return photos;
    return photos.filter((p) => p.category === category);
  }, [photos, category]);

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const img = new Image();
        img.onload = () => {
          const ratio = img.height / img.width;
          const height = Math.round(280 * ratio) + 40;
          addPhoto({
            storage_path: reader.result as string,
            caption: "",
            category: uploadCategory,
            height: Math.min(420, Math.max(240, height)),
            uploader_name: "M",
          });
        };
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  const lightboxPhoto =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  return (
    <AppShell>
      <main className="mx-auto max-w-[1200px] px-6 pt-16 sm:px-10 sm:pt-20">
        <PageHeader
          label="Moments"
          title="最近照片"
          description="每一个瞬间，都值得被温柔收藏。"
          action={
            <div className="flex items-center gap-3">
              <select
                value={uploadCategory}
                onChange={(e) =>
                  setUploadCategory(e.target.value as PhotoCategory)
                }
                className="rounded-full border border-primary/10 bg-background/50 px-4 py-2.5 text-[12px] font-medium text-muted focus:outline-none"
              >
                <option value="daily">日常</option>
                <option value="date">约会</option>
                <option value="food">美食</option>
              </select>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full bg-primary/12 px-6 py-3 text-[13px] font-medium text-foreground transition-all hover:bg-primary/20"
              >
                <span>+</span>
                <span>上传照片</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />
            </div>
          }
        />

        <div className="mb-10">
          <CategoryFilter selected={category} onSelect={setCategory} />
        </div>

        {loaded ? (
          filtered.length > 0 ? (
            <div className="masonry-grid">
              {filtered.map((photo, index) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  onClick={() => setLightboxIndex(index)}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <p className="font-display text-[22px] font-light text-muted/60">
                还没有照片
              </p>
              <p className="mt-2 text-[13px] font-light text-muted/40">
                上传第一张，开始记录你们的瞬间
              </p>
            </div>
          )
        ) : (
          <div className="flex min-h-[200px] items-center justify-center text-muted">
            加载中...
          </div>
        )}
      </main>

      {lightboxPhoto && lightboxIndex !== null && (
        <PhotoLightbox
          photo={lightboxPhoto}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((i) =>
              i !== null ? (i - 1 + filtered.length) % filtered.length : null
            )
          }
          onNext={() =>
            setLightboxIndex((i) =>
              i !== null ? (i + 1) % filtered.length : null
            )
          }
          onDelete={deletePhoto}
          onUpdateCaption={(id, caption) => updatePhoto(id, { caption })}
        />
      )}
    </AppShell>
  );
}

function PhotoCard({
  photo,
  index,
  onClick,
}: {
  photo: Photo;
  index: number;
  onClick: () => void;
}) {
  const variant = VARIANTS[index % VARIANTS.length];
  const hasImage = photo.storage_path.length > 0;

  return (
    <motion.div
      className="masonry-item"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.figure
        className="group relative cursor-pointer overflow-hidden rounded-[20px] ring-1 ring-foreground/[0.04]"
        style={{ height: photo.height }}
        onClick={onClick}
        whileHover={{ scale: 1.015 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
        {photo.caption && (
          <figcaption className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/30 to-transparent px-4 py-4 text-[12px] font-light text-white/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {photo.caption}
          </figcaption>
        )}
      </motion.figure>
    </motion.div>
  );
}
