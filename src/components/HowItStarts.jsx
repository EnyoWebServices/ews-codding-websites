"use client";
import { useEffect, useState } from "react";
import { PhoneCall } from "lucide-react";
import Reveal from "./Reveal";

const STEPS = [
  ["Talk to us", "Book a free consultation. Tell us about your business, your customers and what you want to achieve."],
  ["We plan and build", "We suggest the right mix of Meta ads, Google ads, SEO and website work, then our team gets it done."],
  ["You get the leads", "Your campaigns go live and we track every enquiry. We share simple reports and keep improving the results."],
];

const Head = ({ title, cta }) => (
  <div className="flex items-center justify-between">
    <b className="text-[13px]">{title}</b>
    <span className="rounded-md bg-ink px-2.5 py-1 text-[10px] font-bold text-white">{cta}</span>
  </div>
);
const Sk = ({ w }) => <div className={`h-3 rounded-full bg-slate-100 ${w}`} />;

function Screen({ i }) {
  if (i === 0) {
    return (
      <>
        <Head title="Free consultation" cta="Book" />
        <div className="mt-4 space-y-2"><Sk w="w-full" /><Sk w="w-2/3" /></div>
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-violet-50 p-3 ring-1 ring-violet-100">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-purple to-brand-violet text-white"><PhoneCall size={18} aria-hidden /></span>
          <span><b className="block text-[13px]">Call with our team</b><span className="text-[11px] text-slate-500">Free, no obligation</span></span>
        </div>
        <p className="mt-5 text-[11px] font-semibold text-slate-500">Pick a time</p>
        <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
          <span className="rounded-lg bg-brand-purple py-2 text-white">Morning</span>
          <span className="rounded-lg bg-slate-100 py-2 text-slate-500">Afternoon</span>
          <span className="rounded-lg bg-slate-100 py-2 text-slate-500">Evening</span>
        </div>
      </>
    );
  }
  if (i === 1) {
    const rows = [["Meta ads", "w-[85%]"], ["Google ads", "w-[70%]"], ["SEO", "w-[55%]"], ["Website", "w-[40%]"]];
    return (
      <>
        <Head title="Your plan" cta="Approve" />
        <div className="mt-5 space-y-4">
          {rows.map(([t, w], k) => (
            <div key={t}>
              <p className="text-[12px] font-bold">{t}</p>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className={`bar-x h-full rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan ${w}`} style={{ animationDelay: `${0.2 + k * 0.15}s` }} />
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }
  const bars = [["Mon", 45], ["Tue", 60], ["Wed", 52], ["Thu", 75], ["Fri", 68], ["Sat", 90]];
  return (
    <>
      <Head title="Weekly leads" cta="Share" />
      <div className="relative mt-12 flex h-40 items-end gap-3">
        {bars.map(([d, h], k) => (
          <div key={d} className="relative flex h-full flex-1 items-end">
            {k === 3 && <span className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[10px] font-bold text-white">Growing data</span>}
            <span className="bar w-full rounded-t-lg bg-gradient-to-t from-brand-violet/20 to-brand-violet" style={{ height: `${h}%`, "--d": `${0.15 + k * 0.1}s` }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-3 text-center text-[10px] font-semibold text-slate-400">
        {bars.map(([d]) => <span key={d} className="flex-1">{d}</span>)}
      </div>
    </>
  );
}

export default function HowItStarts() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-paper pb-10 pt-14 md:pb-16 md:pt-20">
      <div aria-hidden className="float pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-brand-violet/15 blur-3xl" />
      <div aria-hidden className="float pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl" style={{ "--d": "2s" }} />

      <div className="container-x">
        <Reveal>
          <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-[0_24px_70px_rgba(83,17,170,.10)] ring-1 ring-brand-purple/10 sm:rounded-[2.5rem]">
            <div className="px-5 pb-7 pt-8 text-left sm:px-8 md:px-14 md:pb-9 md:pt-12">
              <h2 className="text-[clamp(1.75rem,5vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-ink">
                How we{" "}
                <span className="bg-gradient-to-r from-brand-purple via-brand-violet to-brand-cyan bg-clip-text text-transparent">get started?</span>
              </h2>
            </div>

            <div className="grid items-center gap-6 px-5 pb-6 sm:px-8 md:px-14 md:pb-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
              <div className="order-1 relative mx-auto w-full max-w-[21rem] sm:max-w-[23rem] lg:order-2 lg:max-w-[26rem]">
                <div aria-hidden className="absolute inset-8 rounded-full bg-brand-violet/20 blur-3xl" />
                <div className="relative mx-auto aspect-[4/5] max-h-[27rem] w-[88%] rounded-[2.2rem] border border-white bg-[linear-gradient(145deg,#6d28d9,#8b4dff_55%,#22d3ee)] p-2.5 shadow-[0_24px_60px_rgba(83,17,170,.22)] sm:w-[78%] lg:w-[82%]">
                  <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-white p-4 ring-1 ring-white/70 sm:p-5">
                    <span aria-hidden className="mx-auto mb-3 block h-1.5 w-14 rounded-full bg-slate-200" />
                    <div key={active} className="feed-in"><Screen i={active} /></div>
                  </div>
                </div>
              </div>

              <ol className="order-2 relative w-full lg:order-1">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="relative pb-3 last:pb-0">
                    <button type="button" onClick={() => setActive(i)} aria-current={active === i ? "step" : undefined} className="group block w-full text-left">
                      <span className={`grid rounded-2xl border p-4 transition-all duration-500 sm:p-5 ${active === i ? "border-brand-purple/20 bg-gradient-to-br from-violet-50 to-cyan-50/70 shadow-[0_12px_30px_rgba(83,17,170,.09)]" : "border-slate-100 bg-white"}`}>
                        <span className="flex items-start gap-3">
                          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-extrabold transition-all ${active === i ? "bg-gradient-to-br from-brand-purple to-brand-violet text-white shadow-[0_8px_18px_rgba(139,77,255,.25)]" : "bg-slate-100 text-slate-400"}`}>{i + 1}</span>
                          <span className="min-w-0">
                            <span className={`block text-base font-extrabold sm:text-lg ${active === i ? "text-ink" : "text-slate-600"}`}>{t}</span>
                            <span className={`mt-1.5 block text-sm leading-6 ${active === i ? "text-slate-600" : "text-slate-400"}`}>{d}</span>
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}