"use client";
import { useEffect, useRef } from "react";

export default function Reveal({ children, className = "", delay = 0, direction = "up", repeat = false, threshold = 0.12, as: Tag = "div" }) {
  const ref = useRef(null);
  const repeatRef = useRef(repeat);
  const thresholdRef = useRef(threshold);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    document.documentElement.classList.add("reveal-enabled");
    if (!("IntersectionObserver" in window)) return el.classList.add("in");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add("in");
        if (!repeatRef.current) io.disconnect();
      } else if (repeatRef.current) {
        el.classList.remove("in");
      }
    }, { threshold: thresholdRef.current });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${direction !== "up" ? `reveal-from-${direction}` : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}