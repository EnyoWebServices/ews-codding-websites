"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import ConsultForm from "@/components/ConsultForm";

export default function ScrollConsultPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  useEffect(() => {
    let hasTriggered = false;

    function checkScrollProgress() {
      const pageHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
      );
      const scrollableHeight = pageHeight - window.innerHeight;
      const scrollProgress =
        scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

      if (!hasTriggered && scrollProgress >= 15) {
        hasTriggered = true;
        previouslyFocusedRef.current = document.activeElement;
        setIsOpen(true);
        window.removeEventListener("scroll", checkScrollProgress);
      }
    }

    window.addEventListener("scroll", checkScrollProgress, { passive: true });
    checkScrollProgress();

    return () => window.removeEventListener("scroll", checkScrollProgress);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (
        previouslyFocusedRef.current instanceof HTMLElement &&
        previouslyFocusedRef.current.isConnected
      ) {
        previouslyFocusedRef.current.focus();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-6">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="scroll-consult-title"
        className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-2xl bg-gradient-to-br from-[#a66bf2] via-[#823bd7] to-[#4e12a0] p-4 shadow-2xl sm:max-h-[calc(100dvh-3rem)] sm:rounded-3xl sm:p-8"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close consultation form"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:top-5"
        >
          <X size={20} aria-hidden />
        </button>
        <h2
          id="scroll-consult-title"
          className="px-10 text-center text-xl font-extrabold text-white sm:text-2xl"
        >
          READY TO GROW YOUR BUSINESS?
        </h2>
        <p className="mt-1 text-center text-sm font-bold text-[#f0e2ff] sm:text-base">
          Book Marketing Consultations
        </p>
        <div className="mt-5">
          <ConsultForm
            id="scroll-popup-consult-form"
            onSuccess={() => setIsOpen(false)}
          />
        </div>
      </div>
    </div>
  );
}
