"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV, SITE } from "@/data/site";
import NavLogo from "./NavLogo";

// Light glass navbar stays visible while scrolling.
export default function Navbar() {
  const path = usePathname();
  const mobileNavRef = useRef(null);

  useEffect(() => {
    if (mobileNavRef.current) mobileNavRef.current.open = false;
  }, [path]);

  const closeMobileNav = () => {
    if (mobileNavRef.current) mobileNavRef.current.open = false;
  };

  const active = (h) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <header className="fixed inset-x-0 top-3 z-50 mx-auto w-[min(94%,1080px)]">
      <div
        className="flex items-center justify-between rounded-[2rem] border border-brand-purple/10 bg-white px-4 py-2 shadow-[0_10px_40px_rgba(83,17,170,.14)] transition-all duration-300 md:px-6"
      >
        <Link href="/" aria-label={`${SITE.name} home`} onClick={closeMobileNav}>
          <NavLogo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active(n.href) ? "bg-brand-purple/10 text-brand-purple" : "text-ink/80 hover:bg-brand-purple/5 hover:text-brand-purple"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn ml-2 !px-5 !py-2.5 text-sm">Chat Us!</a>
        </nav>

        <details ref={mobileNavRef} className="mobile-nav relative lg:hidden">
          <summary className="mobile-nav-toggle cursor-pointer rounded-full p-2 text-ink" aria-label="Toggle navigation">
            <Menu className="mobile-nav-icon-open" />
            <X className="mobile-nav-icon-close" />
          </summary>
          <nav className="absolute right-0 top-full mt-2 w-full min-w-56 rounded-3xl border border-brand-purple/10 bg-white/95 p-3 shadow-xl backdrop-blur-xl" aria-label="Mobile">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} onClick={closeMobileNav} className={`block rounded-2xl px-4 py-3 font-semibold ${active(n.href) ? "bg-brand-purple/10 text-brand-purple" : "text-ink/80"}`}>
                {n.label}
              </Link>
            ))}
            <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn mt-2 block w-full text-center">Chat Us!</a>
          </nav>
        </details>
      </div>
    </header>
  );
}