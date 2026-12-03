import Link from "next/link";

const variants = {
  primary: "bg-amber text-black hover:bg-[#d4ab70]",
  sage: "bg-sage text-black hover:bg-sage-light",
  light: "bg-bone text-black hover:bg-white",
  dark: "bg-black text-bone hover:bg-graphite",
};

export default function Button({
  href,
  variant = "primary",
  external = false,
  className = "",
  children,
  ...rest
}) {
  const classes = `cut-md inline-flex items-center justify-center gap-2 px-6 py-3.5 font-heading text-base font-semibold uppercase tracking-[0.12em] transition-colors ${variants[variant]} ${className}`;

  if (external || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
