import { PetalBackground } from "@/components/home/PetalBackground";
import Link from "next/link";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background px-6 py-20">
      <PetalBackground />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-10 text-center">
          <Link href="/" className="inline-block">
            <span className="text-[36px]" role="img" aria-label="向日葵">
              🌻
            </span>
          </Link>
          <h1 className="font-display mt-4 text-[32px] font-light tracking-[-0.02em] text-foreground">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-[14px] font-light text-muted">{subtitle}</p>
          )}
        </div>

        <div className="glass-surface-strong rounded-[28px] p-8 sm:p-10">
          {children}
        </div>

        <p className="mt-8 text-center">
          <Link
            href="/"
            className="text-[13px] font-light text-muted transition-colors hover:text-foreground"
          >
            ← 返回首页
          </Link>
        </p>
      </div>
    </div>
  );
}
