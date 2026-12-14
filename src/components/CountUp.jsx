"use client";
import { useEffect, useState } from "react";

// Number 0 se upar tak ginta hai
export default function CountUp({ to, duration = 1800 }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    let raf;
    const t0 = performance.now() + 700;
    const tick = (t) => {
      const p = Math.min(Math.max((t - t0) / duration, 0), 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);

  return <>{n.toLocaleString("en-IN")}</>;
}