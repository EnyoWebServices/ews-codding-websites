import Link from "next/link";
import { Check, Minus } from "lucide-react";
import Reveal from "./Reveal";

// Dhyan: sirf wahi points rakho jo tumhari agency sach mein deti hai.
const OTHERS = [
  "Slow replies and long waiting time",
  "Separate agencies for ads, SEO and website",
  "Reports only when you ask for them",
  "Vague plans and hidden costs",
];
const US = [
  "Quick replies and 24/7 support",
  "One team for ads, SEO and website",
  "Simple reports, shared regularly",
  "A clear plan and cost before we start",
];

export default function WhyUs() {
  return (
    <section className="relative isolate overflow-hidden bg-paper pb-16 pt-8 md:pb-24 md:pt-10">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.5rem] bg-white px-5 py-8 shadow-[0_24px_70px_rgba(83,17,170,.10)] ring-1 ring-brand-purple/10 sm:rounded-[2.5rem] sm:px-8 md:px-14 md:py-14">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-violet/10 blur-3xl" />
              <div className="absolute -right-20 bottom-8 h-64 w-64 rounded-full bg-brand-cyan/12 blur-3xl" />
              <div className="absolute left-[8%] top-[18%] h-28 w-28 rotate-12 rounded-[2rem] border border-brand-purple/8 bg-gradient-to-br from-white/80 to-brand-violet/5 backdrop-blur-sm" />
              <div className="absolute bottom-[12%] right-[8%] h-20 w-20 rounded-full border border-brand-cyan/10 bg-gradient-to-br from-white/80 to-brand-cyan/10 backdrop-blur-sm" />
            </div>

            <div className="relative text-left">
              <h2 className="max-w-4xl text-[clamp(1.75rem,5vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-ink">
                What makes us{" "}
                <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent">different?</span>
              </h2>
              <p className="mt-3 text-sm font-semibold text-slate-500 sm:text-lg">EnyoWebServices vs Others</p>
            </div>

            <div className="relative mt-8">
              <div className="grid gap-4 md:grid-cols-2 md:gap-6">
                <div className="rounded-[1.35rem] border border-slate-100 bg-slate-50/70 p-4 sm:p-6">
                  <span className="inline-block rounded-full bg-slate-200 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.12em] text-slate-600">OTHERS</span>
                  <ul className="mt-4 space-y-3">
                    {OTHERS.map((t) => (
                      <li key={t} className="flex items-center gap-3 rounded-xl bg-white px-3 py-3 text-sm font-semibold text-slate-400 sm:text-base">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-400"><Minus size={13} strokeWidth={3} aria-hidden /></span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[1.35rem] border border-brand-purple/15 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-4 sm:p-6">
                  <span className="inline-block rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-3 py-1.5 text-[10px] font-extrabold tracking-[0.12em] text-white shadow-md">ENYOWEBSERVICES</span>
                  <ul className="mt-4 space-y-3">
                    {US.map((t) => (
                      <li key={t} className="flex items-center gap-3 rounded-xl border border-brand-purple/10 bg-white px-3 py-3 text-sm font-bold text-ink shadow-sm transition duration-300 hover:translate-x-1 sm:text-base">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-violet/15 text-brand-purple"><Check size={15} strokeWidth={3} aria-hidden /></span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="relative mt-12 flex justify-center">
              <p className="rounded-xl border border-brand-purple/10 bg-white px-5 py-3 text-sm shadow-sm">
                Still have a question?{" "}
                <Link href="https://wa.me/919582209246?text=Hi%2C%20I%20came%20across%20your%20website%20and%20would%20like%20to%20talk." className="font-bold text-ink underline underline-offset-4 hover:text-brand-purple">Talk to our team</Link>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}