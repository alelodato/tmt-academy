import Image from "next/image";

export const LOGO_SRC = "/logo.png";
// Proporzioni del file /logo.png (365 × 526)
const RATIO = 526 / 365;

export default function Logo({ size = 48, className = "" }) {
  return (
    <Image
      src={LOGO_SRC}
      alt="Logo TMT Academy: scudo con aquila e motto Scientia et Securitas"
      width={size}
      height={Math.round(size * RATIO)}
      className={className}
      priority
    />
  );
}
