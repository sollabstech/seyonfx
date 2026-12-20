import Image from "next/image";
import Link from "next/link";

/** SEYON horse-shield mark with the SEYON / INVESTING wordmark. */
export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <Link href="/" aria-label="SEYON Investing – Home" className="group inline-flex items-center gap-3">
      <Image
        src="/images/logo-mark.png"
        alt=""
        width={221}
        height={256}
        priority={!lg}
        className={`${lg ? "h-[66px]" : "h-[46px]"} w-auto transition-transform duration-500 group-hover:scale-105`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`${lg ? "text-[40px]" : "text-[26px]"} font-bold tracking-[0.04em] text-white`}
        >
          SEYON
        </span>
        <span
          className={`${lg ? "mt-1.5 text-[15px] tracking-[0.46em]" : "mt-1 text-[10.5px] tracking-[0.42em]"} font-medium text-gold-light`}
        >
          INVESTING
        </span>
      </span>
    </Link>
  );
}
