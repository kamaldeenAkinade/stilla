"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { GSAP_EASE_BREATH } from "@/lib/animations";

interface Props {
  size?: number; // base diameter in px
  className?: string;
}

// A slow-pulsing ring set to a real calming breath rate (~4s in, 4s hold, ~6s out = ~14s cycle).
// Appears in the hero (large) and footer (small) from this one component.
export default function BreathingRing({ size = 120, className }: Props) {
  const ringRef = useRef<SVGCircleElement>(null);
  const labelRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;

    // 4s expand → 4s hold → 6s contract → repeat
    const tl = gsap.timeline({ repeat: -1 });
    tl
      .to(ring, { attr: { r: size * 0.46 }, duration: 4, ease: GSAP_EASE_BREATH })
      .to(label, { opacity: 0.9, duration: 1, ease: "none" }, "<")
      .to(ring, { attr: { r: size * 0.46 }, duration: 4, ease: "none" })     // hold
      .to(ring, { attr: { r: size * 0.28 }, duration: 6, ease: GSAP_EASE_BREATH })
      .to(label, { opacity: 0.3, duration: 1, ease: "none" }, "<");

    return () => { tl.kill(); };
  }, [size]);

  const cx = size / 2;
  const cy = size / 2;
  const baseR = size * 0.28;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-hidden
    >
      {/* outer static ring */}
      <circle cx={cx} cy={cy} r={size * 0.46} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={1} />
      {/* breathing ring */}
      <circle ref={ringRef} cx={cx} cy={cy} r={baseR} fill="none" stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.5} />
      {/* subtle dot center */}
      <circle cx={cx} cy={cy} r={2} fill="currentColor" opacity={0.4} />
      <text ref={labelRef} x={cx} y={cy + size * 0.18} textAnchor="middle" fill="currentColor" fontSize={size * 0.09} opacity={0.3} fontFamily="var(--font-body)" letterSpacing="0.15em">
        breathe
      </text>
    </svg>
  );
}
