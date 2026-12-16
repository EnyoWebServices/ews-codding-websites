"use client";

import { Phone } from "lucide-react";
import { SITE } from "@/data/site";

export default function FloatingContact() {
  return (
    <>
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
      {SITE.whatsappHref && (
        <div className="fixed bottom-5 left-4 z-[60] md:bottom-8 md:left-8">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="contact-button-pulse group relative grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgba(37,211,102,.45)] transition-shadow hover:shadow-[0_12px_36px_rgba(37,211,102,.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25d366] md:h-16 md:w-16"
          >
            <span aria-hidden className="contact-call-pulse absolute inset-0 rounded-full bg-[#25d366]/70" />
            <svg
              aria-hidden="true"
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L4 20.2l1.2-3.7a8.5 8.5 0 1 1 15.3-4.8Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M8.4 7.7c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9 2.2 1 2.7.8 3.2.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3l-1.4-.7c-.2-.1-.4-.1-.5.1-.2.3-.6.8-.8.9-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.2-.7-.6-1.2-1.4-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5c.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5L8.4 7.7Z"
                fill="currentColor"
              />
            </svg>
            <span className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-ink px-3 py-2 text-sm text-white opacity-0 shadow-lg transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              Chat on WhatsApp
            </span>
          </a>
        </div>
      )}
    </>
  );
}
