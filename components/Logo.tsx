import Image from "next/image";
import Link from "next/link";

/**
 * The SEYON logo is one fixed lockup: horse shield on top, "SEYON" under it and
 * "LUXURY AND TRUST" under that. Always show the three together – never split
 * the mark from the wording or swap the wording for live text.
 */
export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <Link href="/" aria-label="SEYON Investing – Home" className="group inline-flex shrink-0">
      <Image
        src="/images/seyon-logo.png"
        alt="SEYON – Luxury and Trust"
        width={720}
        height={716}
        priority={!lg}
        sizes={lg ? "180px" : "80px"}
        className={`${
          lg ? "h-[150px] sm:h-[170px]" : "h-[64px] lg:h-[76px]"
        } w-auto transition-transform duration-500 group-hover:scale-[1.04]`}
      />
    </Link>
  );
}
