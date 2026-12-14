import { Search, Megaphone, Globe, Share2 } from "lucide-react";

// [height, color, delay]. Upar ki curves (green -> purple), neeche ki ulti curves (magenta -> yellow)
const TOP = [[105, "#2ee59d", 0.9], [85, "#22d3ee", 1.05], [62, "#38a3f5", 1.2], [42, "#6a7dff", 1.35], [20, "#8a5cd6", 1.5]];
const BOTTOM = [[18, "#e11dd8", 1.6], [40, "#f43f8e", 1.75], [64, "#ef4444", 1.9], [88, "#f97316", 2.05], [108, "#facc15", 2.2]];
const MONTHS = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
const UP = (a) => `M60 130 C125 130 135 ${130 - a} 210 ${130 - a} S295 130 360 130`;
const DOWN = (a) => `M90 170 C150 170 160 ${170 + a} 225 ${170 + a} S300 170 360 170`;
const TOP_LABELS = [[400, 20], [300, 47.5], [200, 75], [100, 102.5], [0, 130]];
const BOTTOM_LABELS = [[0, 170], [100, 197.5], [200, 225], [300, 252.5], [400, 280]];

const CHIPS = [
  [Search, "SEO", "-left-2 top-0", "0s"],
  [Megaphone, "Ads", "-right-2 top-24", "1.2s"],
  [Globe, "Web", "-left-4 bottom-24", "2.2s"],
  [Share2, "Social", "-right-3 bottom-0", "0.6s"],
];

function Curve({ d, color, delay }) {
  return <path d={d} pathLength="1" className="draw-c" fill="none" stroke={color} strokeWidth="3.2" strokeLinecap="round" style={{ "--d": `${delay}s`, filter: `drop-shadow(0 0 5px ${color})` }} />;
}

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg py-8" aria-hidden>
      <div className="float relative overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,#1b0b52_0%,#2d0f86_45%,#0a0620_100%)] p-5 text-white shadow-[0_30px_80px_rgba(83,17,170,.35)] ring-1 ring-white/15">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-cyan/40 blur-3xl" />
        <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-brand-magenta/30 blur-3xl" />

        <div className="relative">
          <p className="text-sm font-semibold text-white/60">Growth Overview</p>
          <p className="mt-1 text-2xl font-extrabold">More Reach. More Leads.</p>
        </div>

        <svg viewBox="0 0 420 295" className="relative mt-3 w-full" fill="none">
          {[...TOP_LABELS, ...BOTTOM_LABELS].map(([label, y], i) => (
            <g key={i}>
              <line x1="40" x2="380" y1={y} y2={y} stroke="white" strokeOpacity=".1" />
              <text x="4" y={y + 3.5} fontSize="10" fill="white" fillOpacity=".75" fontFamily="ui-monospace, monospace">{label}</text>
            </g>
          ))}
          {MONTHS.map((m, i) => (
            <text key={m} x={60 + i * 50} y="154" fontSize="10.5" textAnchor="middle" fill="white" fillOpacity=".8" fontFamily="ui-monospace, monospace">{m}</text>
          ))}
          <g className="breathe" style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
            {TOP.map(([a, c, d]) => <Curve key={c} d={UP(a)} color={c} delay={d} />)}
          </g>
          <g className="breathe" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}>
            {BOTTOM.map(([a, c, d]) => <Curve key={c} d={DOWN(a)} color={c} delay={d} />)}
          </g>
        </svg>
      </div>

      {CHIPS.map(([I, label, pos, d]) => (
        <span key={label} className={`float absolute ${pos} flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-lg ring-1 ring-brand-purple/10`} style={{ "--d": d }}>
          <I size={16} className="text-brand-purple" /> {label}
        </span>
      ))}
    </div>
  );
}