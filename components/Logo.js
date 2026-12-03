import Image from "next/image";

// Sostituire /logo.svg con il logo definitivo (es. /logo.png)
export const LOGO_SRC = "/logo.svg";

export default function Logo({ size = 48, className = "" }) {
  return (
    <Image
      src={LOGO_SRC}
      alt="Logo TMT Academy, scudo con la sigla TMT"
      width={size}
      height={Math.round(size * 1.16)}
      className={className}
      priority
    />
  );
}
