"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/story", label: "Story", icon: "📖" },
  { href: "/moments", label: "Moments", icon: "📷" },
  { href: "/garden", label: "Garden", icon: "🌻" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isAuth = pathname.startsWith("/auth");

  if (isAuth) return null;

  return (
    <nav className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div
        className="flex items-center gap-1 rounded-full px-2 py-2 sm:gap-2 sm:px-3"
        style={{
          background: "rgba(255, 253, 247, 0.72)",
          backdropFilter: "blur(40px) saturate(1.5)",
          WebkitBackdropFilter: "blur(40px) saturate(1.5)",
          border: "1px solid rgba(255, 255, 255, 0.8)",
          boxShadow:
            "0 8px 32px rgba(74, 74, 74, 0.08), 0 1px 2px rgba(232, 185, 49, 0.06)",
        }}
      >
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[12px] font-medium tracking-wide transition-all duration-300 sm:px-5 sm:text-[13px] ${
                active
                  ? "bg-primary/15 text-foreground"
                  : "text-muted hover:bg-foreground/5 hover:text-foreground"
              }`}
            >
              <span className="text-[14px]" aria-hidden>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
