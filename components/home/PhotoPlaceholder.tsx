import type { PhotoPlaceholderVariant } from "@/lib/mock/home";

const VARIANTS: Record<
  PhotoPlaceholderVariant,
  { from: string; to: string; accent: string }
> = {
  cream: {
    from: "#FFF9EE",
    to: "#F5EDD8",
    accent: "rgba(232, 185, 49, 0.12)",
  },
  warm: {
    from: "#FFF5E6",
    to: "#F0E4D0",
    accent: "rgba(232, 185, 49, 0.15)",
  },
  golden: {
    from: "#FFF8E1",
    to: "#F5E6B8",
    accent: "rgba(232, 185, 49, 0.18)",
  },
  sage: {
    from: "#F4F6F0",
    to: "#E4EBE0",
    accent: "rgba(170, 182, 155, 0.2)",
  },
  blush: {
    from: "#FFF5F3",
    to: "#F5E8E4",
    accent: "rgba(201, 160, 160, 0.15)",
  },
  honey: {
    from: "#FFF6E8",
    to: "#F5E0C0",
    accent: "rgba(247, 217, 106, 0.2)",
  },
};

interface PhotoPlaceholderProps {
  variant: PhotoPlaceholderVariant;
  className?: string;
}

export function PhotoPlaceholder({
  variant,
  className = "",
}: PhotoPlaceholderProps) {
  const colors = VARIANTS[variant];

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(145deg, ${colors.from} 0%, ${colors.to} 100%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `radial-gradient(circle at 30% 20%, ${colors.accent} 0%, transparent 50%),
            radial-gradient(circle at 70% 80%, ${colors.accent} 0%, transparent 40%)`,
        }}
        aria-hidden
      />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(74,74,74,0.3) 2px, rgba(74,74,74,0.3) 3px)",
        }}
        aria-hidden
      />

      <div className="relative flex flex-col items-center gap-3 opacity-30">
        <div
          className="h-10 w-10 rounded-full"
          style={{
            background: `radial-gradient(circle, ${colors.accent.replace("0.12", "0.4").replace("0.15", "0.4").replace("0.18", "0.4").replace("0.2", "0.4")} 0%, transparent 70%)`,
          }}
          aria-hidden
        />
        <div className="h-px w-8 bg-foreground/10" aria-hidden />
      </div>
    </div>
  );
}
