"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function HomeHeroBackground() {
  const [backgroundState, setBackgroundState] = useState<"video" | "image">("image");
  const [shouldAnimateBackground, setShouldAnimateBackground] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactViewport = window.matchMedia("(max-width: 767px)");

    const syncBackgroundMotion = () => {
      const shouldAnimate = !motionPreference.matches && !compactViewport.matches;
      setShouldAnimateBackground(shouldAnimate);

      const video = videoRef.current;
      if (!shouldAnimate) {
        video?.pause();
        setBackgroundState("image");
        return;
      }

      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {
          setShouldAnimateBackground(false);
          setBackgroundState("image");
        });
      }
      setBackgroundState("video");
    };

    syncBackgroundMotion();
    motionPreference.addEventListener("change", syncBackgroundMotion);
    compactViewport.addEventListener("change", syncBackgroundMotion);

    return () => {
      motionPreference.removeEventListener("change", syncBackgroundMotion);
      compactViewport.removeEventListener("change", syncBackgroundMotion);
    };
  }, []);

  useEffect(() => {
    if (!shouldAnimateBackground || backgroundState !== "image") return;

    const timeout = window.setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;

      video.currentTime = 0;
      video.play().then(
        () => setBackgroundState("video"),
        () => setShouldAnimateBackground(false)
      );
    }, 10000);

    return () => window.clearTimeout(timeout);
  }, [backgroundState, shouldAnimateBackground]);

  return (
    <div className="fixed left-0 top-0 -z-10 h-screen w-full bg-blue-950">
      <Image
        src="/nrs.jpg"
        alt=""
        fill
        priority
        className={`hero-background-layer absolute left-0 top-0 object-cover transition-opacity duration-1000 ease-in-out ${
          backgroundState === "image" ? "opacity-60" : "opacity-0"
        }`}
      />
      <video
        ref={videoRef}
        muted
        playsInline
        preload={shouldAnimateBackground ? "metadata" : "none"}
        onEnded={() => setBackgroundState("image")}
        className={`hero-background-layer absolute left-0 top-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
          backgroundState === "video" ? "opacity-60" : "opacity-0"
        }`}
      >
        <source src="/tcc-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-slate-900/70" />
    </div>
  );
}
