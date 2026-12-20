import type { Metadata } from "next";
import Image from "next/image";
import PageBanner, { MixedLine } from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/Reveal";
import CtaShowcase from "@/components/CtaShowcase";

export const metadata: Metadata = {
  title: "About Us",
  description: "SEYON Investing combines market expertise, advanced technology and personalised guidance.",
};

const values = [
  { icon: "/images/icon-trust.png", title: "Trust", text: ["A secure and", "transparent platform."] },
  { icon: "/images/icon-expertise.png", title: "Expertise", text: ["Guidance from", "market professionals."] },
  { icon: "/images/icon-innovation.png", title: "Innovation", text: ["Technology-driven", "tools and insights."] },
  { icon: "/images/icon-customer.png", title: "Customer First", text: ["Your financial goals", "are our priority."] },
];

const stats = [
  { icon: "/images/stat-investors.png", value: "10,000+", label: "Happy Investors" },
  { icon: "/images/stat-tools.png", value: "100+", label: "Trading & Investment Tools" },
  { icon: "/images/stat-support.png", value: "Expert", label: "Support Team" },
  { icon: "/images/stat-secure.png", value: "100%", label: "Secure & Reliable" },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="ABOUT US"
        line1="Building"
        line2="Smarter Investors"
        line3={<MixedLine plain="for a" gold="Better Tomorrow" />}
        description="We empower individuals to trade, invest and build long-term wealth with knowledge, technology and expert support."
      />

      {/* ── Who We Are ── */}
      <section className="pt-12 pb-10 sm:pt-14">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[minmax(0,0.43fr)_minmax(0,0.57fr)] lg:gap-14">
          <Reveal variant="left" className="group relative overflow-hidden rounded-[16px] border border-white/[0.06]">
            <Image
              src="/images/about-office.jpg"
              alt="SEYON Investing office reception"
              width={802}
              height={398}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </Reveal>
          <Reveal variant="right">
            <h2 className="text-[34px] leading-tight font-bold text-white sm:text-[44px]">
              Who <span className="text-gold-grad">We Are</span>
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.75] text-[#ececec] sm:text-[18px]">
              SEYON Investing is a trusted investment and trading platform dedicated to helping individuals make smarter
              financial decisions. We combine market expertise, advanced technology and personalized guidance to create
              a simple, secure and rewarding investing experience for everyone.
            </p>
            <div className="gold-rule mt-8 w-[min(100%,380px)]" />
          </Reveal>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="py-8">
        <div className="container-x">
          <SectionTitle>Our Mission &amp; Vision</SectionTitle>
          <div className="mx-auto mt-8 grid max-w-[1210px] gap-6 md:grid-cols-[1fr_0.97fr] md:gap-9">
            {[
              {
                icon: "/images/icon-mission.png",
                title: "Our Mission",
                text: "To make investing and trading simple, accessible and result-driven for everyone.",
              },
              {
                icon: "/images/icon-vision.png",
                title: "Our Vision",
                text: "To be a leading financial platform that creates financially confident and independent investors.",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 120} className="h-full">
                <article className="card-gold card-hover glow-t glow-b flex h-full items-center gap-6 px-6 py-7 sm:gap-9 sm:px-10">
                  <div className="relative size-[76px] shrink-0 sm:size-[92px]">
                    <Image src={c.icon} alt="" fill sizes="92px" className="object-contain" />
                  </div>
                  <div>
                    <h3 className="text-[23px] font-semibold text-gold-grad sm:text-[26px]">{c.title}</h3>
                    <p className="mt-2 text-[16px] leading-[1.6] text-[#ececec] sm:text-[18px]">{c.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="py-8">
        <div className="container-x">
          <SectionTitle>Our Core Values</SectionTitle>
          <div className="mx-auto mt-7 grid max-w-[1210px] grid-cols-2 gap-y-9 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
            {values.map((v, i) => (
              <div key={v.title} className="contents">
                {i > 0 && <span className="vrule hidden lg:block" />}
                <Reveal delay={i * 90} className="flex flex-col items-center px-2 text-center">
                  <div className="relative size-[74px] transition-transform duration-500 hover:-translate-y-1">
                    <Image src={v.icon} alt="" fill sizes="74px" className="object-contain" />
                  </div>
                  <h3 className="mt-3 text-[20px] font-semibold text-white sm:text-[22px]">{v.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-[#e0e0e0] sm:text-[16.5px]">
                    {v.text[0]}
                    <br />
                    {v.text[1]}
                  </p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-10">
        <div className="container-x">
          <Reveal variant="zoom" className="card-gold glow-t glow-b mx-auto max-w-[1260px] rounded-[18px] px-4 py-7 sm:px-8">
            <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
              {stats.map((s, i) => (
                <div key={s.label} className="contents">
                  {i > 0 && <span className="vrule hidden lg:block" />}
                  <div className="flex flex-col items-center px-2 text-center">
                    <div className="relative h-[58px] w-[72px]">
                      <Image src={s.icon} alt="" fill sizes="72px" className="object-contain" />
                    </div>
                    <p className="mt-2.5 text-[28px] leading-tight font-bold text-white sm:text-[34px]">{s.value}</p>
                    <p className="mt-0.5 text-[15px] text-[#e4e4e4] sm:text-[18px]">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pt-6 pb-16">
        <div className="container-x">
          <CtaShowcase
            title={
              <>
                Join Our Growing
                <br />
                <span className="text-gold-grad">Investor Community</span>
              </>
            }
            text="Start your investment journey with SEYON Investing today and move closer to your financial goals."
            image="/images/cta-laptop-about.jpg"
          />
        </div>
      </section>
    </>
  );
}
