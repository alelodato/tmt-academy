import Image from "next/image";

export const LOGO_SRC = "/logo-tmt-academy.png";
// Proporzioni del file /logo-tmt-academy.png (302 × 432)
const RATIO = 432 / 302;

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
