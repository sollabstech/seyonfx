import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Centered section heading flanked by fading gold lines, e.g. "—— Our Services ——". */
export default function SectionTitle({
  children,
  subtitle,
  className = "",
}: {
  children: ReactNode;
  subtitle?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={`text-center ${className}`}>
      <div className="flex items-center justify-center gap-5 sm:gap-8">
        <span className="gold-rule-l hidden h-[3px] w-[70px] sm:block md:w-[110px]" />
        <h2 className="text-[30px] leading-tight font-semibold text-white sm:text-[36px] lg:text-[40px]">{children}</h2>
        <span className="gold-rule-r hidden h-[3px] w-[70px] sm:block md:w-[110px]" />
      </div>
      {subtitle && <p className="mt-2.5 text-[16px] text-[#e0e0e0] sm:text-[17px]">{subtitle}</p>}
    </Reveal>
  );
}
