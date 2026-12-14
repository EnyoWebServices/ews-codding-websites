"use client";
import { useEffect, useState } from "react";

// [section ki id, hover par dikhne wala naam]. Jis id ka section page par nahi hoga, uska dot apne aap nahi banega.
const SECTIONS = [
  ["home", "Home"],
  ["services", "Services"],
  ["about", "About us"],
  ["reviews", "Testimonials"],
  ["process", "How we start"],
  ["why-us", "Why us"],
  ["clients", "Clients"],
  ["contact", "Contact"],
];
const STEP = 40; // har dot ki height (px)

export default function SectionDots() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const found = SECTIONS.map(([id, label]) => ({ id, label, el: document.getElementById(id) })).filter((s) => s.el);
    setItems(found.map(({ id, label }) => ({ id, label })));
    if (!found.length) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.45; // screen ke thoda upar ki line
      let idx = 0;
      found.forEach((s, i) => {
        if (s.el.getBoundingClientRect().top <= line) idx = i;
      });
      // page ke bilkul neeche pahunche toh aakhri dot
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = found.length - 1;
      setActive(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = (id) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  if (items.length < 2) return null;

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-2 top-1/2 z-40 hidden -translate-y-1/2 rounded-full bg-white/90 px-1.5 py-2 shadow-[0_10px_40px_rgba(83,17,170,.22)] ring-1 ring-brand-purple/10 backdrop-blur-md md:block lg:right-5"
    >
      <ul className="relative">
        {/* jitna scroll hua, utni line bhari hui */}
        <span
          aria-hidden
          className="absolute left-1/2 top-5 w-0.5 -translate-x-1/2 rounded-full bg-brand-violet/40 transition-[height] duration-500 ease-out"
          style={{ height: active * STEP }}
        />
        {/* active dot ka ring: dots ke beech slide karta hai */}
        <span
          aria-hidden
          className="pointer-events-none absolute left-1 top-2 h-6 w-6 rounded-full border-2 border-brand-purple bg-brand-purple/10 transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${active * STEP}px)` }}
        />

        {items.map(({ id, label }, i) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => go(id)}
              aria-label={`Go to ${label}`}
              aria-current={i === active ? "true" : undefined}
              className="group relative grid h-10 w-8 place-items-center"
            >
              <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${i <= active ? "bg-brand-purple" : "bg-slate-400"}`} />
              <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-ink px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">
                {label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}