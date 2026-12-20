import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";
import PageBanner, { MixedLine } from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/Reveal";
import MarketAnalysis from "@/components/home/MarketAnalysis";
import { services, site } from "@/lib/site";

const why = [
  { icon: "/images/why-security.png", title: "Security", text: "Trade with a safe and secure platform" },
  { icon: "/images/why-team.png", title: "Expert Team", text: "Guidance from market professionals" },
  { icon: "/images/why-tech.png", title: "Technology", text: "Advanced tools for smarter trading" },
  { icon: "/images/why-support.png", title: "Support", text: "Dedicated assistance whenever you need" },
];

export default function Home() {
  return (
    <>
      <PageBanner
        eyebrow="WELCOME TO SEYON"
        line1="Building"
        line2="Smarter Investors"
        line3={<MixedLine plain="for a" gold="Better Tomorrow" />}
        description="We empower individuals to trade, invest and build long-term wealth with knowledge, technology and expert support."
      />

      {/* ── Our Services ── */}
      <section className="relative pt-14 pb-10 sm:pt-16">
        <div className="container-x">
          <SectionTitle subtitle="Complete investment and trading solutions for every investor.">
            Our <span className="text-gold-grad">Services</span>
          </SectionTitle>

          <div className="mt-9 grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-4 xl:gap-5">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 70} className="h-full">
                <Link
                  href={`/services#${s.id}`}
                  className="card-gold card-hover glow-b flex h-full flex-col items-center px-3 pt-6 pb-7 text-center sm:px-4"
                >
                  <div className="relative h-[64px] w-[84px]">
                    <Image src={s.icon} alt="" fill sizes="84px" className="object-contain" />
                  </div>
                  <h3 className="mt-3 text-[19px] leading-[1.2] font-semibold text-white sm:text-[21px]">
                    {s.shortTitle[0]}
                    <br />
                    {s.shortTitle[1]}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-snug text-[#dcdcdc] sm:text-[14.5px]">{s.short}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose SEYON ── */}
      <section className="py-8">
        <div className="container-x">
          <SectionTitle>Why Choose SEYON?</SectionTitle>
          <div className="mt-8 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-x-7">
            {why.map((w, i) => (
              <div key={w.title} className="contents">
                {i > 0 && <span className="vrule hidden lg:block" />}
                <Reveal delay={i * 90} className="flex items-center gap-4 lg:justify-center">
                  <div className="relative size-[62px] shrink-0">
                    <Image src={w.icon} alt="" fill sizes="62px" className="object-contain" />
                  </div>
                  <div>
                    <h3 className="text-[20px] font-semibold text-white">{w.title}</h3>
                    <p className="mt-0.5 max-w-[210px] text-[15px] leading-snug text-[#dcdcdc]">{w.text}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Market Analysis ── */}
      <section className="pt-8 pb-12">
        <div className="container-x">
          <Reveal className="rounded-2xl border border-gold/45 bg-[linear-gradient(180deg,#121212,#0c0c0c)] p-4 sm:p-6 lg:p-7">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[360px_minmax(0,1fr)] xl:grid-cols-[390px_minmax(0,1fr)]">
              <div className="px-2 lg:px-4">
                <div className="flex items-center gap-3">
                  <div className="relative h-[46px] w-[56px] shrink-0">
                    <Image src="/images/icon-market.png" alt="" fill sizes="56px" className="object-contain" />
                  </div>
                  <h2 className="text-[28px] font-semibold whitespace-nowrap text-white sm:text-[33px]">Market Analysis</h2>
                </div>
                <p className="mt-4 max-w-[400px] text-[17px] leading-relaxed text-[#e6e6e6] sm:text-[18px]">
                  Track live market movements, analyze trends and make informed decisions.
                </p>
                <Link href="/blog" className="btn-gold mt-6 h-[52px] px-7 text-[18px] font-semibold">
                  View Full Market
                  <ArrowRight className="size-5" strokeWidth={2.4} />
                </Link>
              </div>
              <MarketAnalysis />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA band ── */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f9d567_0%,#f2c44c_45%,#d9a92f_100%)]">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(40%_120%_at_20%_0%,rgba(255,255,255,0.35),transparent_70%),radial-gradient(30%_100%_at_85%_100%,rgba(160,110,10,0.35),transparent_70%)]" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#7a5a10] via-[#fff1b8] to-[#7a5a10]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#7a5a10] via-[#fff1b8] to-[#7a5a10]" />
        <Reveal className="container-x relative flex flex-col items-center gap-6 py-10 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-5 md:flex-row md:items-center">
            <Rocket className="size-[68px] shrink-0 -rotate-6 text-[#1a1406]" strokeWidth={1.35} />
            <div>
              <h2 className="text-[26px] leading-tight font-bold text-[#0d0d0d] sm:text-[34px]">Start Your Trading Journey Today!</h2>
              <p className="mt-1.5 text-[16px] font-medium text-[#2a2008] sm:text-[18px]">
                Create a free account and experience smart investing with SEYON.
              </p>
            </div>
          </div>
          <Link
            href={site.signupUrl}
            className="group inline-flex h-[62px] shrink-0 items-center gap-3 rounded-xl border border-[#3a2c08] bg-[linear-gradient(180deg,#1a1a1a,#050505)] px-8 text-[19px] font-semibold text-white shadow-[0_10px_30px_rgba(60,40,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(60,40,0,0.5)] sm:text-[21px]"
          >
            Create Free Account
            <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
