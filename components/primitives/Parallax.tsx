"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  children: React.ReactNode;
  speed?: number; // 0 = fixed, 1 = scroll with page, negative = opposite
  className?: string;
}

// Moves children at a different speed than the scroll.
// speed < 1 = slower than page (pulled back), speed > 1 = faster.
export default function Parallax({ children, speed = 0.4, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;

    const tween = gsap.to(el, {
      yPercent: (speed - 1) * 30,
      ease: "none",
      scrollTrigger: {
        trigger: el.parentElement ?? el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
