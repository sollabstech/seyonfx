"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, User, X, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // close the mobile menu whenever the route changes
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 transition-[background,box-shadow] duration-300 ${
        scrolled ? "bg-ink/90 shadow-[0_8px_30px_rgba(0,0,0,0.55)] backdrop-blur-md" : "bg-ink"
      }`}
    >
      <div className="container-x flex h-[80px] items-center justify-between gap-6 lg:h-[92px]">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-[clamp(1.5rem,3.4vw,3.4rem)] lg:flex">
          {navLinks.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`group relative py-2 text-[17px] font-medium transition-colors ${
                  active ? "text-gold-bright" : "text-white hover:text-gold-light"
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[3px] w-full origin-center rounded-full bg-gradient-to-r from-[#f7c948] via-[#ffd45a] to-[#d4af37] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-60"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link href={site.loginUrl} className="btn-outline h-[46px] px-5 text-[16px]">
            <User className="size-[18px] fill-current" strokeWidth={1.5} />
            Login
          </Link>
          <Link href={site.signupUrl} className="btn-gold h-[46px] px-6 text-[16px]">
            Create Free Account
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="grid size-11 place-items-center rounded-lg border border-line text-gold-bright transition-colors hover:bg-gold/10 lg:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* thin divider with a soft gold glow in the middle */}
      <div className="relative h-px bg-white/[0.06]">
        <div className="absolute inset-x-[25%] top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="animate-menu-in fixed inset-x-0 top-[81px] bottom-0 overflow-y-auto bg-ink/97 backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Mobile" className="container-x flex flex-col py-6">
            {navLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-white/[0.07] py-4 text-lg font-medium ${
                    active ? "text-gold-bright" : "text-white"
                  }`}
                >
                  {l.label}
                  <ArrowRight className={`size-5 ${active ? "text-gold-bright" : "text-gold/70"}`} />
                </Link>
              );
            })}
            <div className="mt-8 grid gap-3">
              <Link href={site.loginUrl} className="btn-outline h-12 text-base">
                <User className="size-[18px] fill-current" strokeWidth={1.5} />
                Login
              </Link>
              <Link href={site.signupUrl} className="btn-gold h-12 text-base">
                Create Free Account
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
