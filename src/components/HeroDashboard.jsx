"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, CalendarClock, Code2, Megaphone, UsersRound, Workflow } from "lucide-react";

const TOTAL_SPEND_LAKH = 500;
const YEARS = [2023, 2024, 2025, 2026];
const SPEND_PER_YEAR_LAKH = TOTAL_SPEND_LAKH / YEARS.length;
const SPEND_POINTS = YEARS.map((year, index) => ({
  year,
  spend: SPEND_PER_YEAR_LAKH * (index + 1),
  x: 50 + (index * 500) / (YEARS.length - 1),
  y: 160 - ((SPEND_PER_YEAR_LAKH * (index + 1)) / TOTAL_SPEND_LAKH) * 132,
}));
const SPEND_SEGMENTS = SPEND_POINTS.slice(1).map((point, index) => {
  const previous = SPEND_POINTS[index];
  const controlOffset = (point.x - previous.x) / 3;
  const curve = `C ${previous.x + controlOffset} ${previous.y} ${point.x - controlOffset} ${point.y} ${point.x} ${point.y}`;

  return {
    curve,
    d: `M ${previous.x} ${previous.y} ${curve}`,
    color: index === 0 ? "#dc2626" : "#16a34a",
  };
});
const SPEND_AREA_PATH = `M ${SPEND_POINTS[0].x} ${SPEND_POINTS[0].y} ${SPEND_SEGMENTS.map(({ curve }) => curve).join(" ")} L ${SPEND_POINTS[SPEND_POINTS.length - 1].x} 160 L ${SPEND_POINTS[0].x} 160 Z`;
const SPEND_ACCESSIBLE_SUMMARY = SPEND_POINTS
  .map(({ year, spend }) => `${year}: ${formatSpend(spend)}`)
  .join(", ");

const SERVICES = [
  [Code2, "Website Development"],
  [Megaphone, "Meta & Google Ads"],
  [Workflow, "AI Automation"],
];

function cardInteractionProps(label, isActive, onActivate) {
  return {
    role: "button",
    tabIndex: 0,
    "aria-label": label,
    "aria-pressed": isActive,
    onClick: onActivate,
    onKeyDown: (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onActivate();
      }
    },
  };
}

function formatSpend(lakh) {
  if (lakh < 100) return `₹${Number(lakh.toFixed(2))} Lakh`;
  if (lakh >= TOTAL_SPEND_LAKH) return "₹5 Crore";
  return `₹${(lakh / 100).toFixed(2)} Crore`;
}

function formatChartSpend(lakh) {
  if (lakh < 100) return `₹${lakh.toFixed(2)}L`;
  return `₹${(lakh / 100).toFixed(2)}Cr`;
}

function StatCard({ area, value, label, detail, badge, icon: Icon, isActive, onActivate }) {
  return (
    <div
      {...cardInteractionProps(`${value}: ${label}`, isActive, onActivate)}
      className={`dwrap ${area}${isActive ? " is-active" : ""}`}
    >
      <div className="dcard dcard-brand dashboard-stat-card h-full">
        <div className="dashboard-stat-head">
          <span className="dashboard-stat-icon"><Icon size={18} strokeWidth={2.2} aria-hidden /></span>
          <span className="dashboard-stat-badge">{badge}</span>
        </div>
        <p className="dashboard-stat-value">{value}</p>
        <p className="dashboard-stat-label">{label}</p>
        <p className="dashboard-stat-detail">{detail}</p>
      </div>
    </div>
  );
}

function AdSpendCard({ isActive, onActivate }) {
  const graphRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectGraphPosition = (clientX) => {
    const graph = graphRef.current;
    if (!graph) return;

    const bounds = graph.getBoundingClientRect();
    if (!bounds.width) return;

    const chartX = ((clientX - bounds.left) / bounds.width) * 600;
    const index = Math.max(
      0,
      Math.min(YEARS.length - 1, Math.round((chartX - 50) / (500 / (YEARS.length - 1))))
    );
    setSelectedIndex(index);
  };

  const handleGraphPointerMove = (event) => {
    selectGraphPosition(event.clientX);
  };

  const handleGraphPointerDown = (event) => {
    const graph = graphRef.current;
    if (!graph) return;

    if (typeof graph.setPointerCapture === "function") {
      graph.setPointerCapture(event.pointerId);
    }
    handleGraphPointerMove(event);
  };

  const handleGraphPointerUp = (event) => {
    const graph = graphRef.current;
    if (!graph) return;

    if (typeof graph.hasPointerCapture === "function" && graph.hasPointerCapture(event.pointerId)) {
      graph.releasePointerCapture(event.pointerId);
    }
  };

  const handleGraphPointerLeave = (event) => {
    if (event.pointerType === "mouse") setSelectedIndex(null);
  };

  const handleGraphTouch = (event) => {
    const touch = event.touches[0] || event.changedTouches[0];
    if (!touch) return;
    selectGraphPosition(touch.clientX);
  };

  const spendLakh = selectedIndex === null ? TOTAL_SPEND_LAKH : SPEND_POINTS[selectedIndex].spend;

  return (
    <div
      {...cardInteractionProps(`Managed ad spend: ${formatSpend(spendLakh)}`, isActive, onActivate)}
      className={`dwrap dashboard-spend${isActive ? " is-active" : ""}`}
    >
      <div className="dcard dcard-brand flex h-full flex-col">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-slate-600">Managed ad spend</p>
          <span className="rounded-full bg-brand-purple/10 px-2.5 py-1 text-[10px] font-bold text-brand-purple">2023–2026</span>
        </div>
        <p className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:mt-4 sm:text-5xl lg:text-6xl">{formatSpend(spendLakh)}</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          ₹1.25 crore per year on average, from 2023 to 2026.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="rounded-full bg-brand-purple/10 px-3 py-1.5 text-xs font-bold text-brand-purple">Meta Ads</span>
          <span className="rounded-full bg-brand-cyan/10 px-3 py-1.5 text-xs font-bold text-brand-purple">Google Ads</span>
        </div>
        <div
          role="img"
          aria-label={`Cumulative ad spend by year: ${SPEND_ACCESSIBLE_SUMMARY}. Currently showing ${selectedIndex === null ? "the total" : SPEND_POINTS[selectedIndex].year}, ${formatSpend(spendLakh)}.`}
          className="mt-5 pt-2 sm:mt-6 sm:pt-3"
        >
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-600">
            <span>Cumulative spend by year</span>
          </div>
          <div className="dashboard-spend-plot">
            <svg
              ref={graphRef}
              viewBox="0 0 600 190"
              className="dashboard-spend-chart w-full cursor-crosshair touch-pan-y"
              preserveAspectRatio="none"
              onPointerDown={handleGraphPointerDown}
              onPointerMove={handleGraphPointerMove}
              onPointerUp={handleGraphPointerUp}
              onPointerLeave={handleGraphPointerLeave}
              onTouchStart={handleGraphTouch}
              onTouchMove={handleGraphTouch}
            >
              <defs>
                <linearGradient id="adSpendArea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#8b4dff" stopOpacity=".16" />
                  <stop offset="1" stopColor="#8b4dff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="600" height="190" fill="transparent" pointerEvents="all" />
              {[34, 72, 110, 148].map((y) => (
                <line key={y} x1="30" x2="570" y1={y} y2={y} stroke="#cbd5e1" strokeOpacity=".65" />
              ))}
              <path d={SPEND_AREA_PATH} fill="url(#adSpendArea)" />
              {SPEND_SEGMENTS.map((segment, index) => (
                <path
                  key={SPEND_POINTS[index + 1].year}
                  d={segment.d}
                  fill="none"
                  stroke={segment.color}
                  strokeWidth="4"
                  strokeLinecap="round"
                  pathLength="1"
                  className="ad-spend-segment"
                  style={{ animationDelay: `${index * 0.32}s` }}
                />
              ))}
              {SPEND_POINTS.map((point, index) => (
                <g
                  key={point.year}
                  role="button"
                  tabIndex={0}
                  aria-label={`${point.year}: ${formatSpend(point.spend)} cumulative ad spend`}
                  onClick={() => setSelectedIndex(index)}
                  onPointerDown={() => setSelectedIndex(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedIndex(index);
                    }
                  }}
                  className="dashboard-spend-point"
                >
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={selectedIndex === index ? 8 : 4}
                    fill={index === 0 ? "#dc2626" : "#16a34a"}
                  />
                  <text
                    x={point.x}
                    y={point.y - 9}
                    textAnchor={index === 0 ? "start" : index === SPEND_POINTS.length - 1 ? "end" : "middle"}
                    fontSize="10"
                    fontWeight="700"
                    fill={index === 0 ? "#b91c1c" : "#15803d"}
                  >
                    {formatChartSpend(point.spend)}
                  </text>
                </g>
              ))}
            </svg>
            <div className="-mt-1 grid grid-cols-4 text-center text-[10px] font-bold text-slate-600 sm:text-xs" aria-hidden="true">
              {YEARS.map((year) => <span key={year}>{year}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServicesCard({ isActive, onActivate }) {
  return (
    <div
      {...cardInteractionProps("Our services: website development, ads, and AI automation", isActive, onActivate)}
      className={`dwrap dashboard-services${isActive ? " is-active" : ""}`}
    >
      <div className="dcard dcard-brand dashboard-services-card h-full">
        <div className="dashboard-services-heading">
          <div>
            <p className="dashboard-services-kicker">WHAT WE DO</p>
            <p className="dashboard-services-title">Our services</p>
          </div>
        </div>
        <ul className="dashboard-services-list">
          {SERVICES.map(([Icon, label], index) => (
            <li key={label} className="dashboard-service-row">
              <span className={`dashboard-service-icon dashboard-service-icon-${index + 1}`}>
                <Icon size={18} aria-hidden />
              </span>
              <span className="dashboard-service-label">{label}</span>
              <ArrowUpRight className="dashboard-service-arrow" size={17} aria-hidden />
            </li>
          ))}
        </ul>
        <p className="dashboard-services-footer">
          <span aria-hidden className="dashboard-services-status" />
          A dedicated team delivering work to clients worldwide.
        </p>
      </div>
    </div>
  );
}

export default function HeroDashboard() {
  const [activeCard, setActiveCard] = useState(null);
  const activateCard = (card) => {
    setActiveCard((current) => current === card ? null : card);
  };

  return (
    <div
      role="group"
      aria-label="Agency experience and services"
      className="dash font-display"
    >
      <div aria-hidden className="dashboard-glow" />
      <StatCard
        area="dashboard-years"
        isActive={activeCard === "years"}
        onActivate={() => activateCard("years")}
        value="4+ Years"
        label="Digital marketing experience"
        detail="A dedicated team of specialists."
        badge="EXPERIENCE"
        icon={CalendarClock}
      />
      <AdSpendCard isActive={activeCard === "spend"} onActivate={() => activateCard("spend")} />
      <StatCard
        area="dashboard-brands"
        isActive={activeCard === "brands"}
        onActivate={() => activateCard("brands")}
        value="350+ Brands"
        label="Brands we have worked with"
        detail="Website development, ads and AI automation."
        badge="BRAND PARTNERS"
        icon={UsersRound}
      />
      <ServicesCard isActive={activeCard === "services"} onActivate={() => activateCard("services")} />
    </div>
  );
}
