 "use client";

import { useEffect, useRef, useState } from "react";

const CURVES = [
  { id: "enyo-flow-left-1", d: "M -60 70 C 250 70, 570 500, 700 1460" },
  { id: "enyo-flow-left-2", d: "M -60 190 C 280 190, 600 570, 700 1460" },
  { id: "enyo-flow-left-3", d: "M -60 330 C 310 330, 635 660, 700 1460" },
  { id: "enyo-flow-left-4", d: "M -60 490 C 350 490, 665 760, 700 1460" },
  { id: "enyo-flow-left-5", d: "M -60 670 C 390 670, 685 890, 700 1460" },
  { id: "enyo-flow-left-6", d: "M -60 870 C 430 870, 700 1040, 700 1460" },
  { id: "enyo-flow-right-1", d: "M 1500 70 C 1190 70, 870 500, 740 1460" },
  { id: "enyo-flow-right-2", d: "M 1500 190 C 1220 190, 900 570, 740 1460" },
  { id: "enyo-flow-right-3", d: "M 1500 330 C 1190 330, 865 660, 740 1460" },
  { id: "enyo-flow-right-4", d: "M 1500 490 C 1150 490, 835 760, 740 1460" },
  { id: "enyo-flow-right-5", d: "M 1500 670 C 1110 670, 815 890, 740 1460" },
  { id: "enyo-flow-right-6", d: "M 1500 870 C 1070 870, 800 1040, 740 1460" },
];

const FLOW_BALLS = [
  { path: "enyo-flow-left-2", duration: "17s", begin: "-5s", color: "purple" },
  { path: "enyo-flow-left-5", duration: "21s", begin: "-13s", color: "cyan" },
  { path: "enyo-flow-right-1", duration: "19s", begin: "-9s", color: "cyan" },
  { path: "enyo-flow-right-4", duration: "16s", begin: "-2s", color: "purple" },
  { path: "enyo-flow-right-6", duration: "23s", begin: "-16s", color: "purple" },
];

export default function HeroFlowBackground() {
  const svgRef = useRef(null);
  const [height, setHeight] = useState(null);

  useEffect(() => {
    const updateHeight = () => {
      const section = svgRef.current?.closest("section");
      const badges = section?.querySelector("#hero-review-badges");
      if (!section || !badges) return;

      const sectionRect = section.getBoundingClientRect();
      const badgesRect = badges.getBoundingClientRect();
      setHeight(Math.max(0, badgesRect.bottom - sectionRect.top));
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);

    const badges = svgRef.current?.closest("section")?.querySelector("#hero-review-badges");
    const observer = badges ? new ResizeObserver(updateHeight) : null;
    if (badges) observer.observe(badges);

    return () => {
      window.removeEventListener("resize", updateHeight);
      observer?.disconnect();
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="hero-flow-background"
      viewBox="0 0 1440 1500"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={height ? { height } : undefined}
    >
      <defs>
        {CURVES.map(({ id, d }) => <path key={id} id={id} d={d} />)}
      </defs>
      <g className="hero-flow-lines">
        {CURVES.map(({ id }, index) => (
          <use key={id} href={`#${id}`} className={index % 4 === 1 ? "hero-flow-line-accent" : ""} />
        ))}
      </g>
      <g className="hero-flow-balls">
        {FLOW_BALLS.map(({ path, duration, begin, color }) => (
          <g key={path} className={`hero-flow-ball hero-flow-ball-${color}`}>
            <circle className="hero-flow-ball-halo" r="8" />
            <circle className="hero-flow-ball-core" r="3.2" />
            <animateMotion dur={duration} begin={begin} repeatCount="indefinite">
              <mpath href={`#${path}`} />
            </animateMotion>
          </g>
        ))}
      </g>
    </svg>
  );
}
