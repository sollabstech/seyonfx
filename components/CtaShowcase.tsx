import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

/** Gold-lit call-to-action card with the laptop + phone artwork on the right. */
export default function CtaShowcase({
  title,
  text,
  image,
}: {
  title: ReactNode;
  text: ReactNode;
  image: string;
}) {
  return (
    <Reveal variant="zoom" className="card-gold glow-t glow-b overflow-hidden rounded-[18px]">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_90%_at_78%_55%,rgba(240,180,50,0.42),rgba(150,105,20,0.12)_55%,rgba(10,10,10,0)_80%),linear-gradient(100deg,#0d0d0d_0%,#141109_45%,#3a2a0c_100%)]"
      />
      <div className="relative grid items-center md:grid-cols-[1fr_1.05fr]">
        <div className="px-6 pt-10 pb-4 sm:px-10 md:py-14 lg:pl-[72px]">
          <h2 className="text-[32px] leading-[1.18] font-bold text-white sm:text-[40px] lg:text-[44px]">{title}</h2>
          <p className="mt-4 max-w-[470px] text-[16.5px] leading-relaxed text-[#ededed] sm:text-[18px]">{text}</p>
          <Link href={site.signupUrl} className="btn-gold mt-7 h-[54px] px-8 text-[18px] font-semibold">
            Create Free Account
            <ArrowRight className="size-5" strokeWidth={2.4} />
          </Link>
        </div>
        <div
          className="relative aspect-[1015/410] w-full md:h-full md:aspect-auto md:min-h-[300px]"
          style={{
            maskImage: "linear-gradient(90deg, transparent 0%, #000 22%)",
            WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 22%)",
          }}
        >
          <Image src={image} alt="SEYON trading platform on laptop and mobile" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover object-right" />
        </div>
      </div>
    </Reveal>
  );
}
