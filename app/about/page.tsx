import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, MapPin } from "lucide-react";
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

const founder = {
  name: "Akash R",
  role: "Founder, SEYON Investing",
  photo: "/images/founder-akash.jpg",
  intro: "Akash R founded SEYON Investing to make investing and trading simple, accessible and result-driven for everyone.",
  facts: [
    { icon: MapPin, label: "From", value: "Thanjavur, Tamil Nadu" },
    { icon: GraduationCap, label: "Education", value: "Diploma in Mechanical Engineering" },
  ],
};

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

      {/* ── Founder ── */}
      <section className="py-10">
        <div className="container-x">
          <SectionTitle subtitle="The person behind SEYON Investing.">
            Meet Our <span className="text-gold-grad">Founder</span>
          </SectionTitle>

          <Reveal variant="zoom" className="mx-auto mt-9 max-w-[1080px]">
            <article className="card-gold glow-b grid md:grid-cols-[minmax(0,410px)_minmax(0,1fr)]">
              {/* The mask fades the photo into the card (down on mobile, right + down on desktop). */}
              <div className="group relative aspect-[5/6] overflow-hidden rounded-t-[13px] bg-black [mask-image:linear-gradient(to_bottom,#000_68%,transparent)] md:aspect-auto md:min-h-[470px] md:rounded-l-[13px] md:rounded-tr-none md:[mask-composite:intersect] md:[mask-image:linear-gradient(to_right,#000_70%,transparent),linear-gradient(to_bottom,#000_84%,transparent)]">
                <Image
                  src={founder.photo}
                  alt={`${founder.name}, ${founder.role}`}
                  fill
                  sizes="(min-width: 768px) 410px, 100vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                {/* soft gold halo behind the head */}
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_40%_at_50%_28%,rgba(212,175,55,0.16),transparent_70%)] mix-blend-screen" />
              </div>

              <div className="flex flex-col justify-center px-6 pt-2 pb-9 sm:px-10 md:py-12 lg:px-14">
                <p className="flex items-center gap-4 text-[13px] font-medium tracking-[0.32em] text-gold-bright sm:text-[14px]">
                  FOUNDER
                  <span className="gold-rule-r inline-block h-[3px] w-[70px] rounded-full" />
                </p>
                <h3 className="mt-3 text-[40px] leading-tight font-bold text-gold-grad sm:text-[50px]">{founder.name}</h3>
                <p className="mt-1 text-[17px] font-medium text-white sm:text-[19px]">{founder.role}</p>
                <p className="mt-5 max-w-[520px] text-[16px] leading-[1.75] text-[#e6e6e6] sm:text-[17.5px]">{founder.intro}</p>

                <ul className="mt-7 grid gap-4">
                  {founder.facts.map(({ icon: Icon, label, value }) => (
                    <li key={label} className="flex items-center gap-4">
                      <span className="flex size-[50px] shrink-0 items-center justify-center rounded-xl border border-gold/55 bg-gold/[0.08] text-gold-bright shadow-[0_0_16px_rgba(212,175,55,0.15)]">
                        <Icon className="size-[24px]" strokeWidth={1.8} aria-hidden />
                      </span>
                      <span>
                        <span className="block text-[13px] tracking-wide text-muted uppercase">{label}</span>
                        <span className="block text-[17px] font-medium text-white sm:text-[18px]">{value}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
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
