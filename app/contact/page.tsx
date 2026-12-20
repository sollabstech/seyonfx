import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageBanner, { MixedLine } from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the SEYON Investing team for support, guidance and service enquiries.",
};

const features = [
  { icon: "/images/feat-support.png", title: "Quick Support", text: "Get timely assistance from our team" },
  { icon: "/images/feat-guidance.png", title: "Trusted Guidance", text: "Expert help for your investment needs" },
  { icon: "/images/feat-enquiry.png", title: "Service Enquiry", text: "Know more about our trading & investment services" },
  { icon: "/images/feat-account.png", title: "Account Assistance", text: "Help with registration, login or account issues" },
];

const c = site.contact;
const info = [
  { icon: "/images/info-office.png", title: "Our Office", lines: c.addressLines },
  { icon: "/images/info-call.png", title: "Call Us", lines: [c.phone], href: `tel:${c.phone.replace(/\s/g, "")}` },
  { icon: "/images/info-email.png", title: "Email Us", lines: [c.email], href: `mailto:${c.email}` },
  { icon: "/images/info-hours.png", title: "Working Hours", lines: c.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="CONTACT US"
        line1="Let’s Talk About"
        line2="Your Financial Goals"
        line3={<MixedLine plain="We’re" gold="Here to Help" />}
        description="Reach out to our team for support, expert guidance or to learn more about our trading and investment services."
      />

      <section className="relative overflow-hidden pt-10 pb-16">
        {/* gold light swirls */}
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 1000" preserveAspectRatio="none">
          <defs>
            <linearGradient id="sw" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#ffd45a" stopOpacity="0" />
              <stop offset="0.5" stopColor="#ffd45a" stopOpacity="0.7" />
              <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#sw)">
            <path d="M-40 260 C 90 330, 70 560, -20 720" strokeWidth="1.6" />
            <path d="M-60 300 C 110 380, 90 640, -40 820" strokeWidth="1" opacity="0.6" />
            <path d="M1480 420 C 1360 520, 1330 720, 1400 980" strokeWidth="2" />
            <path d="M1500 460 C 1390 560, 1370 760, 1440 1000" strokeWidth="1" opacity="0.6" />
          </g>
        </svg>

        <div className="container-x relative">
          {/* feature strip */}
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
            {features.map((f, i) => (
              <div key={f.title} className="contents">
                {i > 0 && <span className="vrule hidden lg:block" />}
                <Reveal delay={i * 90} className="flex items-start gap-4">
                  <div className="relative size-[58px] shrink-0">
                    <Image src={f.icon} alt="" fill sizes="58px" className="object-contain" />
                  </div>
                  <div>
                    <h2 className="text-[18.5px] font-semibold text-white">{f.title}</h2>
                    <p className="mt-0.5 max-w-[220px] text-[14.5px] leading-snug text-[#dcdcdc]">{f.text}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-12">
            {/* form */}
            <Reveal variant="left" className="card-gold glow-t glow-b rounded-[20px] px-5 py-8 sm:px-10 sm:py-10">
              <h2 className="text-[34px] leading-tight font-bold text-white sm:text-[42px]">
                Send Us a <span className="text-gold-grad">Message</span>
              </h2>
              <p className="mt-2 text-[16px] text-[#ececec] sm:text-[18px]">
                Fill in the details below and our team will get back to you shortly.
              </p>
              <ContactForm />
            </Reveal>

            {/* contact info */}
            <div>
              <Reveal variant="right" className="flex items-center gap-6">
                <h2 className="text-[32px] leading-tight font-bold text-white sm:text-[42px]">
                  Contact <span className="text-gold-grad">Information</span>
                </h2>
                <span className="gold-rule-r hidden h-[3px] w-[110px] shrink-0 xl:block" />
              </Reveal>

              <ul className="mt-6 space-y-5">
                {info.map((it, i) => (
                  <Reveal as="li" key={it.title} variant="right" delay={i * 80} className="flex items-center gap-6">
                    <div className="relative h-[64px] w-[80px] shrink-0">
                      <Image src={it.icon} alt="" fill sizes="80px" className="object-contain" />
                    </div>
                    <div>
                      <h3 className="text-[20px] font-semibold text-white sm:text-[22px]">{it.title}</h3>
                      {it.href ? (
                        <a href={it.href} className="mt-0.5 block text-[16.5px] break-all text-[#ececec] transition-colors hover:text-gold-light sm:text-[18px]">
                          {it.lines[0]}
                        </a>
                      ) : (
                        it.lines.map((l) => (
                          <p key={l} className="text-[16.5px] leading-snug text-[#ececec] sm:text-[18px]">
                            {l}
                          </p>
                        ))
                      )}
                    </div>
                  </Reveal>
                ))}
              </ul>

              {/* map */}
              <Reveal variant="zoom" className="card-gold glow-t glow-b mt-8 grid overflow-hidden rounded-[18px] sm:grid-cols-[0.95fr_1.05fr]">
                <div className="relative aspect-[390/296] sm:aspect-auto sm:min-h-[210px]">
                  <Image src="/images/contact-map.jpg" alt="Map showing the SEYON Investing office" fill sizes="(min-width: 640px) 280px, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-col justify-center px-6 py-7 sm:px-6">
                  <h3 className="text-[23px] font-semibold text-white sm:text-[25px]">Find Us on Map</h3>
                  <p className="mt-2 text-[16.5px] leading-snug text-[#ececec] sm:text-[18px]">Visit our office for personal support.</p>
                  <a
                    href={c.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold mt-5 h-[50px] w-fit px-5 text-[16px] font-semibold whitespace-nowrap"
                  >
                    View on Google Maps
                    <ArrowUpRight className="size-5" strokeWidth={2.4} />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
