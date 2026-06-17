"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface Props {
  children: React.ReactNode;
  speed?: number; // pixels per second
  direction?: "left" | "right";
  className?: string;
}

// Infinite horizontal ticker. Duplicates children to fill the track.
export default function Marquee({ children, speed = 40, direction = "left", className }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const track = trackRef.current;
    if (!track) return;

    const width = track.scrollWidth / 2;
    const duration = width / speed;

    tweenRef.current = gsap.fromTo(
      track,
      { x: direction === "left" ? 0 : -width },
      {
        x: direction === "left" ? -width : 0,
        duration,
        ease: "none",
        repeat: -1,
      }
    );

    return () => { tweenRef.current?.kill(); };
  }, [speed, direction]);

  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <div ref={trackRef} className="flex whitespace-nowrap" style={{ willChange: "transform" }}>
        <span className="flex">{children}</span>
        <span className="flex" aria-hidden>{children}</span>
      </div>
    </div>
  );
}
