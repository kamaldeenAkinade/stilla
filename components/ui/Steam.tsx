"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Props {
  opacity?: number;
  className?: string;
}

// Animated steam layer — sits behind content and drifts upward softly.
// Uses SVG filter + CSS animation. Falls back gracefully to still gradient under reduced motion.
export default function Steam({ opacity = 0.18, className }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tendrils = containerRef.current?.querySelectorAll<SVGPathElement>(".tendril");
    if (!tendrils) return;

    tendrils.forEach((el, i) => {
      gsap.to(el, {
        y: "-30%",
        opacity: 0,
        duration: 6 + i * 1.4,
        delay: i * 1.2,
        ease: "sine.inOut",
        repeat: -1,
        repeatDelay: 1,
        yoyo: false,
      });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none select-none ${className ?? ""}`}
      style={{ opacity }}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="blur-steam" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        {[
          { x: 200, d: "M200,700 Q220,600 190,500 Q170,400 210,300" },
          { x: 450, d: "M450,750 Q480,640 440,530 Q420,430 460,320" },
          { x: 720, d: "M720,720 Q700,610 730,500 Q750,390 710,280" },
          { x: 960, d: "M960,740 Q990,630 950,520 Q930,420 970,310" },
          { x: 1200, d: "M1200,700 Q1220,590 1180,480 Q1160,380 1200,270" },
        ].map((s, i) => (
          <path
            key={i}
            className="tendril"
            d={s.d}
            stroke="white"
            strokeWidth="60"
            fill="none"
            strokeLinecap="round"
            filter="url(#blur-steam)"
            opacity="0.6"
          />
        ))}
      </svg>
    </div>
  );
}
