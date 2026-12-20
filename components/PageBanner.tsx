import Image from "next/image";
import type { ReactNode } from "react";

/**
 * The shared hero banner used on every page (gold bull + candlesticks).
 * Pass page-specific text; the artwork and layout stay the same everywhere.
 */
export default function PageBanner({
  eyebrow,
  line1,
  line2,
  line3,
  description,
}: {
  eyebrow: string;
  line1: ReactNode;
  line2: ReactNode;
  line3: ReactNode;
  description: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink">
      {/* warm glow behind the artwork */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(48%_70%_at_75%_62%,rgba(212,160,40,0.22),rgba(10,10,10,0)_70%)]"
      />
      {/* artwork */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 w-full opacity-40 sm:opacity-60 md:w-[72%] md:opacity-100 lg:w-[61%]"
        style={{
          maskImage: "linear-gradient(90deg, transparent 0%, #000 14%)",
          WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 14%)",
        }}
      >
        <Image
          src="/images/banner-bull.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 61vw, (min-width: 768px) 72vw, 100vw"
          className="animate-page-in object-cover object-[70%_center] md:object-left"
        />
      </div>
      {/* readability scrim on small screens */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent md:via-ink/20" />

      <div className="container-x relative flex min-h-[340px] flex-col justify-center py-12 md:min-h-[360px] lg:min-h-[372px]">
        <div className="max-w-[640px]">
          <p className="flex items-center gap-4 text-[14px] font-medium tracking-[0.32em] text-gold-bright sm:text-[15px]">
            {eyebrow}
            <span className="gold-rule-r inline-block h-[3px] w-[90px] rounded-full" />
          </p>
          <h1 className="mt-4 text-[38px] leading-[1.12] font-bold tracking-[-0.01em] text-white sm:text-[46px] lg:text-[54px]">
            <span className="block">{line1}</span>
            <span className="text-gold-grad block">{line2}</span>
            <span className="block">{line3}</span>
          </h1>
          <p className="mt-5 max-w-[460px] text-[16px] leading-[1.6] text-[#e8e8e8] sm:text-[17px]">{description}</p>
        </div>
      </div>

      {/* glowing gold line along the bottom */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#ffd45a]/80 via-[#d4af37]/50 to-[#d4af37]/10" />
      <div aria-hidden className="absolute bottom-0 left-0 h-6 w-1/2 bg-[radial-gradient(60%_100%_at_30%_100%,rgba(255,200,70,0.35),transparent)]" />
    </section>
  );
}

/** Helper for the "for a Better Tomorrow" style third line: plain words + gold words. */
export function MixedLine({ plain, gold }: { plain: string; gold: string }) {
  return (
    <>
      <span className="font-medium">{plain} </span>
      <span className="text-gold-grad">{gold}</span>
    </>
  );
}
