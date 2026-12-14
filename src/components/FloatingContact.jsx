"use client";

import { Phone } from "lucide-react";
import { SITE } from "@/data/site";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-[60] md:bottom-8 md:right-8">
      <a
        href={SITE.phoneHref}
        aria-label={`Urgent Connect: Call ${SITE.phone}`}
        className="contact-button-pulse group relative grid h-14 w-14 place-items-center rounded-full bg-[#22c55e] text-white shadow-[0_10px_30px_rgba(34,197,94,.55)] transition-shadow hover:shadow-[0_12px_36px_rgba(34,197,94,.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22c55e] md:h-16 md:w-16"
      >
        <span aria-hidden className="contact-call-pulse absolute inset-0 rounded-full bg-[#22c55e]/70" />
        <span aria-hidden className="relative">
          <Phone size={27} />
        </span>
        <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-ink px-3 py-2 text-left text-sm text-white opacity-0 shadow-lg transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="block font-extrabold">Urgent Connect</span>
          <span className="block font-semibold">{SITE.phone}</span>
        </span>
      </a>
    </div>
  );
}
