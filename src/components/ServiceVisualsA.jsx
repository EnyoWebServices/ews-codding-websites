import { Heart, MessageCircle, Send, MousePointer2, Palette } from "lucide-react";

export function AdsVisual() {
  return (
    <div className="relative h-full overflow-hidden bg-[linear-gradient(135deg,#faf8ff_0%,#f3efff_55%,#eefaff_100%)] p-4 sm:p-6">
      <div aria-hidden className="absolute left-1/2 top-[54%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-violet/10" />
      <div aria-hidden className="absolute left-1/2 top-[54%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-cyan/20" />
      <div aria-hidden className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-cyan/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-brand-violet/20 blur-3xl" />

      <div className="relative mx-auto flex h-full max-w-[31rem] items-center justify-center">
        <div className="sv-premium-ad absolute left-[3%] top-[9%] z-10 w-[38%] rotate-[-7deg] rounded-[1.25rem] border border-white/90 bg-white p-2.5 shadow-[0_18px_40px_rgba(83,17,170,.16)]">
          <div className="flex items-center justify-between">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#1877F2] text-[7px] font-black text-white">f</span>
            <span className="h-1.5 w-10 rounded-full bg-slate-200" />
          </div>
          <div className="mt-2 h-20 overflow-hidden rounded-xl bg-[linear-gradient(145deg,#5b21b6,#8b5cf6_55%,#22d3ee)] p-3 text-white">
            <p className="text-[7px] font-bold uppercase tracking-[0.16em] text-white/70">Grow your brand</p>
            <p className="mt-1.5 text-sm font-black leading-tight">Built for<br />attention.</p>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="h-5 w-14 rounded-full bg-brand-purple" />
            <span className="h-2 w-8 rounded-full bg-slate-200" />
          </div>
        </div>

        <div className="sv-main-ad relative z-20 h-[82%] w-[62%] overflow-hidden rounded-[1.6rem] border-[5px] border-white bg-[#150a2d] shadow-[0_28px_70px_rgba(83,17,170,.28)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(34,211,238,.28),transparent_24%),radial-gradient(circle_at_20%_78%,rgba(244,63,94,.20),transparent_28%),linear-gradient(145deg,#38156e,#6d28d9_58%,#ec4899)]" />
          <span aria-hidden className="absolute -right-12 -top-10 h-36 w-36 rounded-full border-[18px] border-white/10" />
          <span aria-hidden className="absolute bottom-[-50px] left-[-44px] h-40 w-40 rounded-full bg-cyan-300/20 blur-md" />

          <div className="relative flex h-full flex-col p-4 text-white sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-black uppercase tracking-[0.24em] text-white/65">EWS Campaign</span>
              <span className="flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2 py-1 text-[7px] font-bold backdrop-blur">
                <i className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.9)]" /> LIVE
              </span>
            </div>

            <div className="my-auto">
              <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-cyan-200">Smarter marketing</p>
              <p className="mt-2 max-w-[12rem] text-[1.35rem] font-black leading-[1.02] tracking-tight sm:text-2xl">
                Turn clicks<br />into customers.
              </p>
              <span className="mt-4 inline-flex rounded-full bg-white px-3 py-1.5 text-[8px] font-black text-brand-purple shadow-[0_8px_22px_rgba(255,255,255,.22)]">
                Start growing
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {["Reach", "Leads", "Sales"].map((label, i) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/10 px-2 py-2 backdrop-blur-md">
                  <span className="block h-1 w-7 rounded-full bg-white/35" />
                  <span className={`mt-1.5 block h-1.5 rounded-full ${i === 0 ? "w-8 bg-cyan-300" : i === 1 ? "w-6 bg-violet-300" : "w-7 bg-pink-300"}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sv-google-premium absolute right-[0%] bottom-[9%] z-30 w-[43%] rotate-[5deg] rounded-[1.15rem] border border-white bg-white p-3 shadow-[0_20px_45px_rgba(18,8,43,.16)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-[8px] font-black text-[#4285F4]">G</span>
              <span className="text-[9px] font-black text-slate-700">Google Ads</span>
            </div>
            <span className="rounded-full bg-amber-50 px-2 py-1 text-[7px] font-black text-amber-600">Sponsored</span>
          </div>
          <div className="mt-2.5 rounded-xl bg-slate-50 p-2.5">
            <span className="block h-1.5 w-[85%] rounded-full bg-brand-violet/50" />
            <span className="mt-1.5 block h-1 w-full rounded-full bg-slate-200" />
            <span className="mt-1 block h-1 w-2/3 rounded-full bg-slate-200" />
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.75)]" />
            <span className="text-[7px] font-bold text-emerald-600">Ready for more customers</span>
          </div>
        </div>

        <div className="sv-ad-cursor absolute bottom-[3%] right-[10%] z-40 text-brand-violet">
          <MousePointer2 size={28} className="fill-white drop-shadow-[0_5px_8px_rgba(18,8,43,.25)]" aria-hidden />
        </div>
      </div>
    </div>
  );
}

/* =============== DESIGN: 3 creatives ka card-shuffle, floating design tools =============== */
const CREATIVES = [
  ["from-fuchsia-500 via-pink-500 to-orange-400", "Festive Sale", "Big offers this week"],
  ["from-violet-600 via-indigo-500 to-cyan-400", "New Arrival", "Now in store"],
  ["from-emerald-500 via-teal-500 to-cyan-400", "Grand Opening", "Join us this Sunday"],
];

export function DesignVisual() {
  return (
    <div className="relative h-full overflow-hidden">
      <div aria-hidden className="absolute -right-10 top-0 h-48 w-48 rounded-full bg-brand-magenta/15 blur-3xl" />
      <div aria-hidden className="absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-brand-cyan/20 blur-3xl" />

      {CREATIVES.map(([bg, t1, t2], i) => (
        <div
          key={t1}
          className={`sv-shuffle absolute left-1/2 top-1/2 -ml-[5.25rem] -mt-[6.75rem] h-[13.5rem] w-[10.5rem] overflow-hidden rounded-2xl border-4 border-white bg-gradient-to-br shadow-2xl ${bg}`}
          style={{ animationDelay: `${-3 * i}s` }}
        >
          <span aria-hidden className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/25" />
          <span aria-hidden className="absolute -bottom-10 -left-8 h-32 w-32 rounded-full bg-white/15" />
          <div className="relative flex h-full flex-col justify-between p-4 text-white">
            <span className="h-2 w-10 rounded-full bg-white/70" />
            <div>
              <span className="block text-2xl font-extrabold leading-tight">{t1}</span>
              <span className="mt-1.5 block text-xs font-semibold text-white/85">{t2}</span>
              <span className="mt-3 block h-7 w-24 rounded-full bg-white/95" />
            </div>
          </div>
        </div>
      ))}

      <div className="float-sm absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-2 shadow-lg ring-1 ring-slate-100">
        <Palette size={14} aria-hidden className="text-brand-purple" />
        {["#8b4dff", "#22d3ee", "#f43f8e", "#facc15"].map((c) => <i key={c} className="h-3.5 w-3.5 rounded-full" style={{ background: c }} />)}
      </div>
      <div className="float-sm absolute bottom-5 right-4 rounded-xl bg-white px-3.5 py-2 text-lg font-extrabold text-brand-purple shadow-lg ring-1 ring-slate-100" style={{ "--d": "1.2s" }}>Aa</div>
      <div className="float-sm absolute right-5 top-8 flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[11px] font-bold text-white shadow-lg" style={{ "--d": ".6s" }}>
        <MousePointer2 size={12} aria-hidden className="fill-white" /> Your brand
      </div>
    </div>
  );
}

/* =============== SOCIAL: stories, post, heart burst, comments, emojis =============== */
const STORIES = ["from-fuchsia-400 to-orange-300", "from-violet-400 to-cyan-300", "from-emerald-400 to-teal-300"];
const COMMENTS = [
  ["Love this! 😍", "left-[4.5rem] top-[8.5rem]", "0s"],
  ["Where can I buy?", "left-[3.5rem] top-[11.5rem]", "2.3s"],
  ["Great work 👏", "left-[5rem] top-[14.5rem]", "4.6s"],
];

export function SocialVisual() {
  return (
    <div className="relative h-full overflow-hidden">
      <div aria-hidden className="absolute -left-10 top-6 h-40 w-40 rounded-full bg-brand-cyan/15 blur-2xl" />

      <div className="absolute left-4 top-5 flex flex-col gap-3">
        {STORIES.map((g, i) => (
          <span key={g} className="relative h-11 w-11">
            <span className="sv-spin absolute inset-0 rounded-full bg-[conic-gradient(#f59e0b,#ec4899,#8b4dff,#f59e0b)]" style={{ animationDelay: `${-i}s` }} />
            <span className="absolute inset-[3px] rounded-full bg-white p-0.5">
              <span className={`block h-full w-full rounded-full bg-gradient-to-br ${g}`} />
            </span>
          </span>
        ))}
      </div>

      <div className="absolute right-4 top-5 w-[11.5rem] rounded-2xl bg-white p-3 shadow-xl ring-1 ring-slate-100 sm:right-6 sm:w-[12.5rem]">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-full bg-gradient-to-br from-brand-purple to-brand-cyan" />
          <span className="h-2 w-16 rounded bg-slate-200" />
        </div>
        <div className="relative mt-2 aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-violet-200 via-pink-200 to-amber-100">
          <span aria-hidden className="absolute bottom-0 left-1/2 h-20 w-32 -translate-x-1/2 rounded-t-full bg-white/60" />
          <span aria-hidden className="absolute left-4 top-4 h-8 w-8 rounded-full bg-white/70" />
        </div>
        <div className="mt-2 flex items-center gap-3">
          <span className="relative grid h-5 w-5 place-items-center">
            <span aria-hidden className="sv-burst absolute -inset-1 rounded-full border-2 border-red-400" />
            <Heart size={20} aria-hidden className="sv-pop relative fill-red-500 text-red-500" />
          </span>
          <MessageCircle size={20} aria-hidden />
          <Send size={20} aria-hidden />
        </div>
        <span className="mt-2 block h-2 w-24 rounded bg-slate-200" />
        <span className="mt-1.5 block h-2 w-16 rounded bg-slate-100" />
      </div>

      <div className="float-sm absolute bottom-5 left-3 w-[9.5rem] rounded-2xl bg-white p-3 shadow-xl ring-1 ring-slate-100">
        <div className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-full bg-gradient-to-br from-fuchsia-400 to-orange-300" />
          <span><span className="block h-2 w-14 rounded bg-slate-300" /><span className="mt-1.5 block h-2 w-10 rounded bg-slate-200" /></span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="h-5 rounded bg-slate-100" />)}
        </div>
        <span className="mt-3 block rounded-md bg-blue-500 py-1 text-center text-[10px] font-bold text-white">Follow</span>
      </div>

      {COMMENTS.map(([t, pos, d]) => (
        <span key={t} className={`sv-bubble absolute z-10 whitespace-nowrap rounded-2xl rounded-bl-sm bg-ink px-3 py-1.5 text-[11px] font-bold text-white shadow-lg ${pos}`} style={{ animationDelay: d }}>
          {t}
        </span>
      ))}

      {[["❤️", "left-[40%]", "0s"], ["🔥", "left-[52%]", "1.3s"], ["👏", "left-[32%]", "2.6s"]].map(([e, pos, d]) => (
        <span key={e} aria-hidden className={`sv-rise absolute bottom-6 text-2xl ${pos}`} style={{ animationDelay: d }}>{e}</span>
      ))}
    </div>
  );
}