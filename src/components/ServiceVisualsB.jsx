import { Users, FileSpreadsheet, Bell, Search } from "lucide-react";

/* ---------- Automation: dot nodes ke beech chalta hai ---------- */
const NODES = [
  [Users, "Lead from your ad", "bg-cyan-50 text-ink"],
  [FileSpreadsheet, "Saved in Google Sheet", "bg-[#3b3de8] text-white"],
  [Bell, "Your team gets an alert", "bg-[#7c7fd1] text-white"],
];

export function AutomationVisual() {
  return (
    <div className="relative grid h-full place-items-center overflow-hidden p-5">
      <div aria-hidden className="absolute -right-10 bottom-0 h-44 w-44 rounded-full bg-brand-cyan/25 blur-3xl" />
      <div className="relative flex flex-col items-center">
        {NODES.map(([I, t, c], i) => (
          <div key={t} className="flex flex-col items-center">
            <div className={`sv-node flex w-60 items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold ${c}`} style={{ animationDelay: `${i * 1.5}s` }}>
              <I size={18} aria-hidden /> {t}
            </div>
            {i < NODES.length - 1 && (
              <div className="relative h-10 w-0.5 bg-ink/70">
                <span className="sv-travel absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-brand-cyan shadow-[0_0_12px_#22d3ee]" style={{ animationDelay: `${i * 1.5 + 0.9}s` }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Web: page ek ek block karke banta hai ---------- */
export function WebVisual() {
  return (
    <div className="relative h-full overflow-hidden p-3.5 sm:p-5">
      <div aria-hidden className="absolute -left-12 top-10 h-36 w-36 rounded-full bg-brand-cyan/20 blur-3xl" />
      <div aria-hidden className="absolute -right-10 bottom-8 h-40 w-40 rounded-full bg-brand-violet/20 blur-3xl" />

      <div className="relative h-[78%] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_45px_rgba(83,17,170,.16)]">
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#facc15]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
          <span className="ml-2 flex-1 rounded-full border border-slate-100 bg-white px-3 py-1 text-[10px] text-slate-400">yourbusiness.com</span>
        </div>
        <div className="flex items-center justify-between px-4 py-2.5">
          <span className="h-2.5 w-16 rounded-full bg-brand-purple" />
          <div className="flex gap-2"><span className="h-1.5 w-8 rounded-full bg-slate-200" /><span className="h-1.5 w-8 rounded-full bg-slate-200" /><span className="h-1.5 w-8 rounded-full bg-slate-200" /></div>
        </div>
        <div className="grid grid-cols-[1.15fr_.85fr] gap-3 px-4 pb-4">
          <div className="sv-build rounded-xl bg-gradient-to-br from-brand-purple via-brand-violet to-brand-cyan p-4" style={{ animationDelay: ".2s" }}>
            <span className="block h-2 w-14 rounded-full bg-white/50" />
            <span className="mt-3 block h-3 w-11/12 rounded bg-white/95" />
            <span className="mt-2 block h-3 w-4/5 rounded bg-white/95" />
            <span className="mt-2 block h-1.5 w-3/5 rounded bg-white/55" />
            <span className="mt-4 block h-7 w-24 rounded-full bg-white shadow-sm" />
          </div>
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-violet-100 to-cyan-100">
            <span aria-hidden className="sv-build absolute bottom-[-18px] right-[-10px] h-24 w-24 rounded-t-full bg-white/80" style={{ animationDelay: "1s" }} />
            <span aria-hidden className="sv-build absolute left-3 top-3 h-8 w-8 rounded-full bg-white/75" style={{ animationDelay: "1.3s" }} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 px-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="sv-build rounded-lg border border-slate-100 bg-slate-50 p-2" style={{ animationDelay: `${1.4 + i * 0.22}s` }}>
              <span className="block h-7 w-7 rounded-lg bg-gradient-to-br from-brand-violet/25 to-brand-cyan/30" />
              <span className="mt-2 block h-1.5 w-3/4 rounded bg-slate-300" />
              <span className="mt-1 block h-1 w-full rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </div>

      <div className="sv-build absolute bottom-3 right-5 w-[4.8rem] rounded-[1.25rem] border-[5px] border-ink bg-white p-1.5 shadow-2xl" style={{ animationDelay: "2.2s" }}>
        <div className="relative h-[7.25rem] overflow-hidden rounded-xl bg-gradient-to-br from-violet-50 to-cyan-50 p-1.5">
          <span className="absolute left-1/2 top-1 h-1 w-7 -translate-x-1/2 rounded-full bg-ink" />
          <span className="mt-3 block h-2 w-9 rounded bg-brand-purple/70" />
          <span className="mt-1.5 block h-1 w-10 rounded bg-slate-300" />
          <span className="mt-2 block h-12 rounded-lg bg-gradient-to-br from-brand-violet to-brand-cyan" />
          <span className="mt-2 block h-3 w-7 rounded-full bg-brand-purple" />
        </div>
      </div>

    </div>
  );
}

/* ---------- SEO: tumhari site #1 par chadhti hai ---------- */
const ROWS = [
  { name: "Competitor one", cls: "sv-down", pos: 0 },
  { name: "Competitor two", cls: "sv-down", pos: 1 },
  { name: "Your website", cls: "sv-up", pos: 2, me: true },
];

export function SeoVisual() {
  return (
    <div className="flex h-full flex-col p-5 sm:p-6" style={{ "--slot": "5rem" }}>
      <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-500">
        <Search size={16} aria-hidden /> digital marketing agency in Delhi
      </div>
      <div className="relative mt-6" style={{ height: "calc(var(--slot) * 3)" }}>
        {ROWS.map((r) => (
          <div
            key={r.name}
            className={`${r.cls} absolute inset-x-0 flex h-[4.4rem] items-center gap-3 rounded-2xl border px-4 ${r.me ? "z-10 border-brand-violet bg-violet-50 shadow-lg" : "border-slate-200 bg-white"}`}
            style={{ top: `calc(var(--slot) * ${r.pos})` }}
          >
            <span className={`h-9 w-9 shrink-0 rounded-lg ${r.me ? "bg-gradient-to-br from-brand-purple to-brand-violet" : "bg-slate-200"}`} />
            <span className="min-w-0 flex-1">
              <span className={`block truncate text-sm ${r.me ? "font-extrabold text-brand-purple" : "font-semibold text-slate-500"}`}>{r.name}</span>
              <span className="mt-1.5 block h-2 w-4/5 rounded bg-slate-200/80" />
              <span className="mt-1 block h-2 w-3/5 rounded bg-slate-100" />
            </span>
            {r.me && <span className="sv-badge rounded-full bg-brand-purple px-2.5 py-1 text-[11px] font-extrabold text-white">#1</span>}
          </div>
        ))}
      </div>
    </div>
  );
}