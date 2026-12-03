import Link from "next/link";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b-4 border-sage bg-black">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="TMT Academy, torna alla home">
          <Logo size={44} />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-2xl font-bold uppercase tracking-[0.08em] text-sage-light">
              TMT ACADEMY
            </span>
            <span className="mt-1 font-heading text-[11px] font-medium uppercase tracking-[0.14em] text-stone sm:text-xs">
              Tactical Mindset Training Academy
            </span>
          </span>
        </Link>

        <nav aria-label="Menu principale" className="hidden lg:block">
          <NavLinks />
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
