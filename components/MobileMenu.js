"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigazione, contatti } from "@/lib/contatti";
import { Close, Menu } from "./Icons";
import { WhatsAppNumero } from "./Social";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Chiudi il menu" : "Apri il menu"}
        className="cut-sm flex h-12 w-12 items-center justify-center bg-sage text-bone"
      >
        {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Menu principale"
          className="fixed inset-x-0 bottom-0 top-[84px] z-40 flex flex-col overflow-y-auto bg-black px-6 pb-10 pt-8"
        >
          <ul className="flex flex-col">
            {navigazione.map((item, i) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href} className="border-b border-graphite">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-baseline gap-4 py-4 font-heading text-3xl font-bold uppercase ${
                      active ? "text-sage-light" : "text-bone"
                    }`}
                  >
                    <span className="text-sm font-semibold text-lichen">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto pt-10 text-stone">
            <a href={`mailto:${contatti.email}`} className="block text-lg text-bone">
              {contatti.email}
            </a>
            <WhatsAppNumero
              notaSotto
              className="mt-3"
              notaClassName="font-heading text-xs font-semibold uppercase tracking-[0.15em] text-sage-light"
            />
          </div>
        </nav>
      )}
    </div>
  );
}
