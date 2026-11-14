"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedCounter({
  end,
  suffix = "",
  duration = 2000,
  label,
}: {
  end: number;
  suffix?: string;
  duration?: number;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;

    const startCount = () => {
      window.cancelAnimationFrame(animationFrame);
      if (motionPreference.matches) {
        setCount(end);
        return;
      }

      setCount(0);
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (startTimestamp === null) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.floor(easedProgress * end));
        if (progress < 1) animationFrame = window.requestAnimationFrame(step);
      };

      animationFrame = window.requestAnimationFrame(step);
    };

    startCount();
    motionPreference.addEventListener("change", startCount);

    return () => {
      motionPreference.removeEventListener("change", startCount);
      window.cancelAnimationFrame(animationFrame);
    };
  }, [duration, end, isVisible]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="mb-2 text-5xl font-extrabold text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.5)] md:text-6xl">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-center text-xs font-bold uppercase tracking-widest text-blue-100 sm:text-sm">
        {label}
      </div>
    </div>
  );
}
