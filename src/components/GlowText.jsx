"use client";
import { Fragment, useEffect, useRef } from "react";

// Har letter: --h = line mein position (0..1), --k = cursor se kitna paas (0..1, smooth).
// CSS --k se rang, upar uthna aur halka bada hona, teeno chalata hai.
export default function GlowText({ text, radius = 110 }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const letters = [...el.querySelectorAll(".ht-l")];

    // 1) Har line mein letter ki position (offset* par chalta hai, isliye uthne se gadbad nahi hoti)
    const measure = () => {
      const box = letters.map((l) => ({ x: l.offsetLeft, w: l.offsetWidth, y: l.offsetTop, h: l.offsetHeight }));
      const order = box.map((_, i) => i).sort((a, b) => box[a].y - box[b].y || box[a].x - box[b].x);
      const rows = [];
      let last = -1e9;
      for (const i of order) {
        if (box[i].y - last > box[i].h * 0.5) { rows.push([]); last = box[i].y; }
        rows[rows.length - 1].push(i);
      }
      for (const row of rows) {
        const min = Math.min(...row.map((i) => box[i].x));
        const max = Math.max(...row.map((i) => box[i].x + box[i].w));
        for (const i of row) {
          const cx = box[i].x + box[i].w / 2;
          letters[i].style.setProperty("--h", ((cx - min) / (max - min || 1)).toFixed(3));
        }
      }
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    // 2) Pointer ke paas wale letters ka --k; touch par tap ko pointer position ki tarah use karo.
    const canHover = window.matchMedia("(hover: hover)").matches;
    let cleanup = () => {};

    const k = letters.map(() => 0);
    const fs = parseFloat(getComputedStyle(el).fontSize) || 60;
    let raf = 0, mx = -9999, my = -9999;
    let releaseTimer = null;

    const tick = () => {
      raf = 0;
      let busy = false;
      letters.forEach((l, i) => {
        const r = l.getBoundingClientRect();
        // letter upar utha hota hai, isliye distance uski asli (bina uthi) jagah se naapo
        const cy = r.top + r.height / 2 + k[i] * 0.16 * fs;
        const d = Math.hypot(mx - (r.left + r.width / 2), my - cy);
        const t = Math.max(0, 1 - d / radius);
        const target = t * t * (3 - 2 * t);
        k[i] += (target - k[i]) * 0.16;
        if (Math.abs(target - k[i]) < 0.002) k[i] = target; else busy = true;
        l.style.setProperty("--k", k[i].toFixed(3));
      });
      if (busy) raf = requestAnimationFrame(tick);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => { mx = e.clientX; my = e.clientY; schedule(); };
    const leave = () => { mx = my = -9999; schedule(); };
    const touch = (e) => {
      if (e.pointerType !== "touch") return;
      el.classList.add("ht-touch-active");
      move(e);
      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(() => {
        el.classList.remove("ht-touch-active");
        leave();
      }, 650);
    };

    if (canHover) {
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", leave);
    } else {
      el.addEventListener("pointerdown", touch);
    }
    cleanup = () => {
      if (canHover) {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerleave", leave);
      } else {
        el.removeEventListener("pointerdown", touch);
      }
      window.clearTimeout(releaseTimer);
      cancelAnimationFrame(raf);
      el.classList.remove("ht-touch-active");
    };

    return () => { ro.disconnect(); cleanup(); };
  }, [text, radius]);

  const words = text.split(" ");
  return (
    <span ref={root} className="hero-glow-text" aria-hidden="true">
      {words.map((word, w) => (
        <Fragment key={w}>
          <span className="ht-word" style={{ "--w": w }}>
            {[...word].map((ch, c) => <span key={c} className="ht-l">{ch}</span>)}
          </span>
          {w < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}