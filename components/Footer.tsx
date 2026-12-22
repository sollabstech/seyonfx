import Link from "next/link";
import Logo from "./Logo";
import { footerServices, navLinks, site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon, XIcon, YouTubeIcon } from "./SocialIcons";

const company = [
  { label: "About SEYON", href: "/about" },
  { label: "Careers", href: "/contact" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Disclaimer", href: "#" },
];

const socials = [
  { label: "YouTube", href: site.social.youtube, Icon: YouTubeIcon },
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { label: "X", href: site.social.x, Icon: XIcon },
];

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="lg:whitespace-nowrap">
      <h3 className="text-[18px] font-semibold text-white">{title}</h3>
      <div className="mt-3.5">{children}</div>
    </div>
  );
}

const linkCls = "block py-[3px] text-[15.5px] text-[#dedede] transition-colors hover:text-gold-bright";

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-ink">
      <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="container-x relative z-10 py-12 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:flex lg:justify-between lg:gap-6">
          {/* brand */}
          <div className="flex w-fit flex-col items-center sm:col-span-2">
            <Logo size="lg" />
            <p className="mt-5 text-[18px] font-medium tracking-[0.16em] whitespace-nowrap text-gold-light">
              Invest <span className="mx-1.5 text-gold">•</span> Trade <span className="mx-1.5 text-gold">•</span> Grow
            </p>
          </div>
          <span className="vrule hidden self-stretch lg:block" />

          <Col title="Quick Links">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls}>
                {l.label}
              </Link>
            ))}
          </Col>
          <span className="vrule hidden self-stretch lg:block" />

          <Col title="Our Services">
            {footerServices.map((s) => (
              <Link key={s.id} href={`/services#${s.id}`} className={linkCls}>
                {s.label}
              </Link>
            ))}
          </Col>
          <span className="vrule hidden self-stretch lg:block" />

          <Col title="Company">
            {company.map((c) => (
              <Link key={c.label} href={c.href} className={linkCls}>
                {c.label}
              </Link>
            ))}
          </Col>
          <span className="vrule hidden self-stretch lg:block" />

          <div>
            <h3 className="text-[20px] font-semibold text-white">Stay Connected</h3>
            <div className="mt-6 flex flex-wrap gap-3 lg:flex-nowrap">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-[44px] place-items-center rounded-[10px] border-[1.5px] border-gold text-gold-bright transition-all duration-300 hover:-translate-y-1 hover:bg-gold hover:text-ink hover:shadow-[0_8px_22px_rgba(212,175,55,0.35)]"
                >
                  <Icon className="size-[22px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-[13.5px] text-muted sm:flex-row">
          <p>© 2026 SEYON Investing. All rights reserved.</p>
          <p>Investments in securities markets are subject to market risks.</p>
        </div>
      </div>

      {/* gold light swooshes along the bottom edge */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="fsw-l" x1="0" x2="1">
            <stop offset="0" stopColor="#ffd45a" stopOpacity="0.9" />
            <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="fsw-r" x1="1" x2="0">
            <stop offset="0" stopColor="#ffd45a" stopOpacity="0.95" />
            <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 92 C 120 84, 220 84, 330 92" stroke="url(#fsw-l)" strokeWidth="2" fill="none" />
        <path d="M1440 54 C 1330 70, 1210 86, 1020 95" stroke="url(#fsw-r)" strokeWidth="2.5" fill="none" />
        <path d="M1440 70 C 1360 80, 1280 90, 1160 96 L1440 96 Z" fill="url(#fsw-r)" opacity="0.18" />
      </svg>
    </footer>
  );
}
