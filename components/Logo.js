import Image from "next/image";

export const LOGO_SRC = "/logo-tmt.png";
// Proporzioni del file /logo-tmt.png (361 × 521)
const RATIO = 521 / 361;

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
