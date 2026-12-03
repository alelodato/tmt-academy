"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigazione } from "@/lib/contatti";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-1">
      {navigazione.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`block px-3 py-2 font-heading text-base font-semibold uppercase tracking-[0.12em] transition-colors xl:px-4 ${
                active ? "text-sage-light" : "text-bone hover:text-sage-light"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
