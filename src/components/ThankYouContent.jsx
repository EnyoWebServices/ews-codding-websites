"use client";
import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { Check, PhoneCall, Search, Sparkles, Phone, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { SITE } from "@/data/site";

const STEPS = [
  [Search, "We review your enquiry", "Our team goes through what you shared about your business and your goals."],
  [PhoneCall, "We call you", "A specialist calls you on the phone number you gave us to understand what you need."],
  [Sparkles, "You get a clear plan", "We tell you what to do, what it will cost and how long it will take. No pressure."],
];

const subscribeToLeadName = (onStoreChange) => {
  const handleStorage = (event) => {
    if (event.key === "enyo_lead_name" || event.key === null) onStoreChange();
  };
  window.addEventListener("storage", handleStorage);
  return () => window.removeEventListener("storage", handleStorage);
};

const getLeadName = () => {
  try {
    return window.sessionStorage.getItem("enyo_lead_name") || "";
  } catch (error) {
    console.error("Unable to read the submitted lead name from session storage.", error);
    return "";
  }
};

const getServerLeadName = () => "";

const consumePendingLead = () => {
  try {
    if (!window.sessionStorage.getItem("enyo_lead_pending")) return false;
    window.sessionStorage.removeItem("enyo_lead_pending");
    return true;
  } catch (error) {
    console.error("Unable to read or clear the pending lead marker from session storage.", error);
    return false;
  }
};

export default function ThankYouContent() {
  const name = useSyncExternalStore(subscribeToLeadName, getLeadName, getServerLeadName);

  useEffect(() => {
    if (!consumePendingLead()) return;
    if (typeof window.fbq === "function") window.fbq("track", "Lead");
    if (typeof window.gtag === "function") window.gtag("event", "generate_lead");
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-paper pb-24 pt-36 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(rgba(83,17,170,.10)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div aria-hidden className="float pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-brand-violet/15 blur-3xl" />
      <div aria-hidden className="float pointer-events-none absolute -right-32 top-40 -z-10 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl" style={{ "--d": "2s" }} />

      <div className="container-x text-center">
        <span className="relative mx-auto grid h-24 w-24 place-items-center">
          <span aria-hidden className="ring absolute inset-0 rounded-full bg-emerald-400/50" />
          <span className="pop relative grid h-24 w-24 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_18px_40px_rgba(16,185,129,.4)]">
            <Check size={48} strokeWidth={3} aria-hidden />
          </span>
        </span>

        <h1 className="fade-up mt-8 font-display text-4xl font-extrabold tracking-tight md:text-6xl">
          Thank you
          {name && <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent">, {name}</span>}!
        </h1>
        <p className="fade-up mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-600" style={{ "--d": ".15s" }}>
          Your enquiry has been submitted. Our team will call you very soon. We have also sent a confirmation to your email (please check your spam folder if you do not see it).
        </p>

        <div className="fade-up mt-8 flex flex-wrap justify-center gap-4" style={{ "--d": ".3s" }}>
          <Link href="/" className="btn gap-2">Back to Home <ArrowRight size={18} aria-hidden /></Link>
          <a href={SITE.phoneHref} className="btn-outline gap-2"><Phone size={18} aria-hidden /> {SITE.phone}</a>
        </div>
      </div>

      <div className="container-x mt-20">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-purple/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-purple">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-purple" /> What happens next
          </span>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 120}>
              <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-white p-7 text-left shadow-[0_18px_50px_rgba(83,17,170,.10)] ring-1 ring-brand-purple/10">
                <span aria-hidden className="absolute -right-3 -top-6 select-none text-[7rem] font-extrabold leading-none text-brand-purple/[0.06]">0{i + 1}</span>
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-violet text-white shadow-glow">
                  <I size={26} aria-hidden />
                </span>
                <h2 className="relative mt-6 text-xl font-bold">{t}</h2>
                <p className="relative mt-2 leading-7 text-slate-600">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}