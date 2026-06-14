import { AppShell } from "@/components/layout/AppShell";
import { Hero } from "./Hero";
import { CoupleSection } from "./CoupleSection";
import { RecentStories } from "./RecentStories";
import { RecentPhotos } from "./RecentPhotos";
import { MessageBoard } from "./MessageBoard";

export function HomePage() {
  return (
    <AppShell>
      <Hero />

      <main className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10">
        <div className="flex flex-col gap-[120px]">
          <CoupleSection />
          <RecentStories />
          <RecentPhotos />
          <MessageBoard />
        </div>

        <footer className="mt-[120px] pb-8 text-center">
          <p className="font-display text-[13px] font-light tracking-[0.35em] text-muted/50">
            🌻 Himawari
          </p>
        </footer>
      </main>
    </AppShell>
  );
}
