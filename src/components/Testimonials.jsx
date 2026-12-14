"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import Reveal from "./Reveal";
import { SITE, TESTIMONIALS } from "@/data/site";
import { asset } from "@/lib";

function VideoCard({ testimonial, active, playing, onSelect, onPlay }) {
  const [thumb, setThumb] = useState(
    testimonial.poster ? asset(testimonial.poster) : `${SITE.youtubeThumbnailBaseUrl}${testimonial.id}/maxresdefault.jpg`
  );

  if (!active) {
    return (
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Select ${testimonial.name}'s testimonial`}
        className="testimonial-video-frame group block w-full text-left"
      >
        <Image
          src={thumb}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 639px) 18rem, 19rem"
          loading="lazy"
          onError={() => setThumb(`${SITE.youtubeThumbnailBaseUrl}${testimonial.id}/hqdefault.jpg`)}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span aria-hidden className="testimonial-video-shade" />
        <span className="testimonial-video-play" aria-hidden="true">
          <Play size={22} className="ml-0.5 fill-current" />
        </span>
        <span className="testimonial-video-caption">
          <span className="block text-base font-extrabold leading-tight">{testimonial.name}</span>
          <span className="mt-1 block text-xs text-white/70">Client testimonial</span>
        </span>
      </button>
    );
  }

  return (
    <div className="testimonial-video-frame">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`${SITE.youtubeEmbedBaseUrl}${testimonial.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
          title={`Client testimonial: ${testimonial.name}`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={onPlay}
          aria-label={`Play testimonial video: ${testimonial.name}`}
          className="group absolute inset-0 block h-full w-full text-left"
        >
          <Image
            src={thumb}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 639px) 18rem, 19rem"
            loading="lazy"
            onError={() => setThumb(`${SITE.youtubeThumbnailBaseUrl}${testimonial.id}/hqdefault.jpg`)}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <span aria-hidden className="testimonial-video-shade" />
          <span className="testimonial-video-play" aria-hidden="true">
            <Play size={24} className="ml-0.5 fill-current" />
          </span>
          <span className="testimonial-video-caption">
            <span className="block text-lg font-extrabold leading-tight">{testimonial.name}</span>
            <span className="mt-1 block text-sm text-white/75">Client testimonial</span>
          </span>
        </button>
      )}
    </div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState(null);
  const touchStartX = useRef(null);
  const touchPositions = useRef(new Map());
  const swipeHandled = useRef(false);
  if (!TESTIMONIALS.length) return null;

  const slides = TESTIMONIALS.map((testimonial, index) => {
    let position = index - activeIndex;
    if (position > TESTIMONIALS.length / 2) position -= TESTIMONIALS.length;
    if (position < -TESTIMONIALS.length / 2) position += TESTIMONIALS.length;
    return { testimonial, index, position };
  }).sort((a, b) => a.position - b.position);

  const showPrevious = () => {
    setPlayingId(null);
    setActiveIndex((index) => (index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };
  const showNext = () => {
    setPlayingId(null);
    setActiveIndex((index) => (index + 1) % TESTIMONIALS.length);
  };
  const handleTouchStart = (event) => {
    const touches = Array.from(event.touches);
    touchPositions.current = new Map(touches.map((touch) => [touch.identifier, touch.clientX]));
    touchStartX.current = touches.length
      ? touches.reduce((total, touch) => total + touch.clientX, 0) / touches.length
      : null;
    swipeHandled.current = false;
  };
  const handleTouchMove = (event) => {
    Array.from(event.touches).forEach((touch) => {
      touchPositions.current.set(touch.identifier, touch.clientX);
    });
  };
  const handleTouchEnd = (event) => {
    const startX = touchStartX.current;
    Array.from(event.changedTouches).forEach((touch) => {
      touchPositions.current.set(touch.identifier, touch.clientX);
    });
    if (event.touches.length) return;

    const endPositions = Array.from(touchPositions.current.values());
    const endX = endPositions.length
      ? endPositions.reduce((total, position) => total + position, 0) / endPositions.length
      : undefined;
    touchStartX.current = null;
    touchPositions.current.clear();
    if (startX === null || endX === undefined || Math.abs(endX - startX) < 48) return;

    swipeHandled.current = true;
    setPlayingId(null);
    setActiveIndex((index) => (index + (endX < startX ? 1 : -1) + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="testimonials-section relative isolate overflow-hidden py-14 text-ink md:py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-[34rem] w-[42rem] rounded-full bg-brand-violet/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[36rem] rounded-full bg-brand-cyan/10 blur-3xl" />

      <div className="container-x relative z-10">
        <div className="max-w-3xl">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-purple/10 bg-white/75 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-purple shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              Client stories
            </p>
            <h2 className="mt-5 max-w-2xl text-[clamp(1.875rem,5vw,3.75rem)] font-extrabold leading-[1.05] tracking-tight">
              <span className="block">What our clients say.</span>
              <span className="mt-1 block bg-gradient-to-r from-brand-violet via-[#ad8bff] to-brand-cyan bg-clip-text text-transparent">
                In their own words.
              </span>
            </h2>
          </Reveal>
        </div>

        <div
          className="testimonial-stage mt-8 md:mt-12 lg:mt-16"
          role="region"
          aria-label="Client video testimonials"
          aria-roledescription="carousel"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartX.current = null;
            touchPositions.current.clear();
          }}
          onClickCapture={(event) => {
            if (swipeHandled.current) {
              event.preventDefault();
              event.stopPropagation();
              swipeHandled.current = false;
            }
          }}
        >
          {slides.map(({ testimonial, index, position }) => (
            <div
              key={testimonial.id}
              className={`testimonial-slide ${position === 0 ? "is-active" : position < 0 ? "is-side is-left" : "is-side is-right"}`}
              aria-current={position === 0 ? "true" : undefined}
            >
              <VideoCard
                testimonial={testimonial}
                active={position === 0}
                playing={playingId === testimonial.id && position === 0}
                onSelect={() => {
                  setPlayingId(null);
                  setActiveIndex(index);
                }}
                onPlay={() => setPlayingId(testimonial.id)}
              />
            </div>
          ))}
        </div>

        <div className="testimonial-controls mt-6 flex items-center justify-center gap-4 md:mt-8">
          <button type="button" onClick={showPrevious} aria-label="Show previous testimonial" className="testimonial-arrow">
            <ArrowLeft size={19} aria-hidden />
          </button>
          <span className="min-w-16 text-center text-sm font-semibold tabular-nums text-slate-500" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} <span className="mx-1 text-slate-400">/</span> {String(TESTIMONIALS.length).padStart(2, "0")}
          </span>
          <button type="button" onClick={showNext} aria-label="Show next testimonial" className="testimonial-arrow">
            <ArrowRight size={19} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
