"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function GrowthCta() {
  const updatePointerPosition = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - bounds.top}px`);
  };

  return (
    <Link
      href="/contact-us/#contactus"
      className="btn cta-fx group min-w-[16rem] gap-2 whitespace-nowrap !px-7 !py-3.5 text-sm max-md:!py-[1.125rem] sm:!px-9 sm:!py-4 sm:text-base"
      onPointerMove={updatePointerPosition}
    >
      <span className="cta-pour" aria-hidden="true" />
      <span className="relative z-10">Let&apos;s Grow Together</span>
      <ArrowRight size={18} className="relative z-10 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}
