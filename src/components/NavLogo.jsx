"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

// Har baar animation khatam hone ke baad logo itne second ruka rehta hai, phir dobara chalta hai.
const PAUSE_SECONDS = 5;

export default function NavLogo({ staticLogo = false }) {
  const videoRef = useRef(null);
  const timer = useRef(null);

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    clearTimeout(timer.current);
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  const onEnded = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(play, PAUSE_SECONDS * 1000);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  if (staticLogo) {
    return (
      <span className="relative block">
        <Image
          src="/logo-poster-transparent.png"
          alt="EnyoWebServices"
          width={440}
          height={100}
          sizes="176px"
          className="h-9 w-auto md:h-11"
        />
      </span>
    );
  }

  return (
    <span className="relative block">
      <video
        ref={videoRef}
        className="nav-logo-video h-9 w-auto mix-blend-multiply md:h-11"
        width="440"
        height="100"
        autoPlay
        muted
        playsInline
        preload="auto"
        poster="/logo-poster.jpg"
        aria-hidden="true"
        onEnded={onEnded}
        onMouseEnter={play}
      >
        <source src="/logo-animation.mp4" type="video/mp4" />
      </video>
      <Image
        src="/logo-poster.jpg"
        alt="EnyoWebServices"
        width={440}
        height={100}
        sizes="176px"
        className="nav-logo-poster hidden h-9 w-auto mix-blend-multiply md:h-11"
      />
    </span>
  );
}