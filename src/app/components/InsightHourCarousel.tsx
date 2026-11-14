"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

const sessions = Array.from({ length: 12 }, (_, index) => ({
  src: `/flyers/TIH${11 - index}.png`,
  key: `insight-hour-${11 - index}`,
}));

function getLastIndex(track: HTMLDivElement | null) {
  const card = track?.firstElementChild;
  if (!track || !card) return sessions.length - 1;

  const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;
  const step = card.getBoundingClientRect().width + gap;
  const visibleCards =
    step > 0 ? Math.max(1, Math.round(track.clientWidth / step)) : 1;
  return Math.max(0, sessions.length - visibleCards);
}

export default function InsightHourCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastIndex, setLastIndex] = useState(sessions.length - 1);

  useEffect(() => {
    const updateLastIndex = () => setLastIndex(getLastIndex(trackRef.current));
    updateLastIndex();
    window.addEventListener("resize", updateLastIndex);
    return () => window.removeEventListener("resize", updateLastIndex);
  }, []);

  const scrollToSession = (direction: -1 | 1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;

    const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const updateActiveIndex = () => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;

    const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    if (step > 0)
      setActiveIndex(
        Math.min(getLastIndex(track), Math.round(track.scrollLeft / step))
      );
  };

  return (
    <div className="insight-carousel">
      <div
        ref={trackRef}
        className="insight-carousel-track"
        role="region"
        aria-label="TCC Insight Hour session archive"
        tabIndex={0}
        onScroll={updateActiveIndex}
      >
        {sessions.map((session) => (
          <figure key={session.key} className="insight-carousel-card">
            <Image
              src={session.src}
              alt="TCC Insight Hour session artwork"
              fill
              sizes="(max-width: 640px) 84vw, (max-width: 1024px) 48vw, 32vw"
              className="object-cover"
            />
          </figure>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-slate-500" aria-live="polite">
          {String(Math.min(activeIndex + 1, sessions.length)).padStart(2, "0")}{" "}
          <span className="mx-1 text-slate-300">/</span>{" "}
          {String(sessions.length).padStart(2, "0")}
        </p>
        <div className="flex items-center gap-3">
          <a
            href="https://www.youtube.com/@taxcliniccorner"
            target="_blank"
            rel="noopener noreferrer"
            className="tcc-control inline-flex min-h-11 items-center gap-2 rounded-full border border-blue-200 px-4 text-sm font-bold text-blue-900 hover:border-blue-900"
          >
            Explore Insight Hour <ExternalLink aria-hidden="true" size={15} />
          </a>
          <button
            type="button"
            onClick={() => scrollToSession(-1)}
            disabled={activeIndex === 0}
            aria-label="Previous Insight Hour session"
            className="tcc-control inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-blue-950 hover:border-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft aria-hidden="true" size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollToSession(1)}
            disabled={activeIndex >= lastIndex}
            aria-label="Next Insight Hour session"
            className="tcc-control inline-flex h-11 w-11 items-center justify-center rounded-full bg-blue-950 text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
