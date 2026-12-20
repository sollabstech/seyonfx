import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageBanner, { MixedLine } from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/Reveal";
import CtaShowcase from "@/components/CtaShowcase";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Equity, commodity, derivatives, algo and forex trading, mutual funds, portfolio management and trading education.",
};

const steps = [
  { icon: "/images/step-1.png", title: "Create Account", text: ["Sign up for a free", "account."] },
  { icon: "/images/step-2.png", title: "Verify Profile", text: ["Complete your", "KYC verification."] },
  { icon: "/images/step-3.png", title: "Choose a Service", text: ["Select the trading or", "investment service you need."] },
  { icon: "/images/step-4.png", title: "Start Investing", text: ["Trade smarter and", "grow your wealth."] },
];

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="OUR SERVICES"
        line1="Complete"
        line2="Trading Solutions"
        line3={<MixedLine plain="for" gold="Every Investor" />}
        description="From equity and commodities to mutual funds and portfolio management – everything you need to trade and invest with confidence."
      />

      {/* ── Our Services ── */}
      <section className="pt-14 pb-12 sm:pt-16">
        <div className="container-x">
          <SectionTitle subtitle="A complete range of trading and investment services for every investor.">
            Our Services
          </SectionTitle>

          {/* Flex-wrap (not grid) so a short last row sits centred under the others. */}
          <div className="mx-auto mt-10 flex max-w-[1200px] flex-wrap justify-center gap-6 lg:gap-8">
            {services.map((s, i) => (
              <Reveal
                key={s.id}
                id={s.id}
                delay={(i % 3) * 90}
                className="w-full scroll-mt-28 sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
              >
                <article className="card-gold card-hover glow-b flex h-full flex-col items-center px-6 pt-5 pb-8 text-center">
                  <div className="relative h-[132px] w-full max-w-[290px]">
                    <Image src={s.art} alt="" fill sizes="290px" className="object-contain" />
                  </div>
                  <h3 className="mt-2 text-[24px] font-semibold text-white sm:text-[27px]">{s.title}</h3>
                  <p className="mt-2.5 max-w-[320px] flex-1 text-[16px] leading-[1.6] text-[#e2e2e2] sm:text-[17px]">{s.long}</p>
                  <Link href="/contact" className="btn-gold mt-5 h-[44px] px-8 text-[17px] font-semibold" aria-label={`Learn more about ${s.title}`}>
                    Learn More
                    <ArrowRight className="size-[18px]" strokeWidth={2.4} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-10">
        <div className="container-x">
          <SectionTitle subtitle="Get started with SEYON Investing in just 4 simple steps.">How It Works</SectionTitle>

          <ol className="mx-auto mt-10 grid max-w-[1180px] gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-4">
            {steps.map((s, i) => (
              <li key={s.title} className="contents">
                {i > 0 && (
                  <ArrowRight aria-hidden className="mt-[44px] hidden size-9 text-gold lg:block" strokeWidth={1.6} />
                )}
                <Reveal delay={i * 110} className="flex flex-col items-center text-center">
                  <div className="relative size-[108px] transition-transform duration-500 hover:scale-105">
                    <Image src={s.icon} alt="" fill sizes="108px" className="object-contain" />
                  </div>
                  <h3 className="mt-4 text-[20px] font-semibold text-white sm:text-[22px]">
                    <span className="text-gold-bright">{i + 1}.</span> {s.title}
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.55] text-[#e2e2e2] sm:text-[17px] lg:text-[16px] lg:whitespace-nowrap xl:text-[17px]">
                    {s.text[0]}
                    <br />
                    {s.text[1]}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pt-8 pb-16">
        <div className="container-x">
          <CtaShowcase
            title={<span className="text-gold-grad">Ready to Invest?</span>}
            text="Open your free account today and get access to expert insights, trading tools and market updates."
            image="/images/cta-laptop-services.jpg"
          />
        </div>
      </section>
    </>
  );
}
