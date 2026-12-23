import Link from "next/link";
import Eyebrow from "./Eyebrow";
import { ArrowRight } from "./Icons";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  light = false,
  link,
  as: Tag = "h2",
  id,
  className = "",
}) {
  return (
    <div data-rivela="su" className={`flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between ${className}`}>
      <div>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <Tag
          id={id}
          className={`mt-3 font-heading text-4xl font-bold uppercase leading-none lg:text-6xl ${
            light ? "text-black" : "text-bone"
          }`}
        >
          {title}
          {highlight && (
            <span className={`block ${light ? "text-olive" : "text-sage-light"}`}>{highlight}</span>
          )}
        </Tag>
      </div>
      {link && <TextLink href={link.href} light={light}>{link.label}</TextLink>}
    </div>
  );
}

export function TextLink({ href, children, light = false, className = "" }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-heading text-base font-semibold uppercase tracking-[0.15em] ${
        light ? "text-olive hover:text-black" : "text-sage-light hover:text-bone"
      } ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
