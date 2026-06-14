import { getDailyQuote } from "@/lib/quotes";

export function Hero() {
  const quote = getDailyQuote();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-8 text-center">
      <div className="flex max-w-3xl flex-col items-center">
        <span
          className="animate-fade-up mb-10 text-[52px] leading-none sm:text-[64px]"
          role="img"
          aria-label="向日葵"
        >
          🌻
        </span>

        <h1 className="font-display animate-fade-up-delay-1 text-[56px] font-light leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[80px] md:text-[96px]">
          Himawari
        </h1>

        <p className="font-display animate-fade-up-delay-2 mt-4 text-[22px] font-light tracking-[0.12em] text-foreground/80 sm:text-[28px]">
          Just You.
        </p>

        <p className="animate-fade-up-delay-3 mt-6 text-[15px] font-light tracking-[0.04em] text-muted sm:text-[17px]">
          Every memory blooms here.
        </p>

        <div className="animate-fade-up-delay-4 mt-12 max-w-md">
          <p className="text-[14px] font-light leading-[1.8] tracking-[0.02em] text-muted/90 italic sm:text-[15px]">
            &ldquo;{quote}&rdquo;
          </p>
        </div>
      </div>

      <div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex flex-col items-center gap-2 opacity-30">
          <span className="text-[10px] tracking-[0.3em] text-muted uppercase">
            scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-muted/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
