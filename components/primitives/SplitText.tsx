"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { GSAP_EASE_OUT, DURATION_SLOW, STAGGER_WORD } from "@/lib/animations";

interface Props {
  text: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  by?: "word" | "char";
  delay?: number;
  stagger?: number;
  className?: string;
  animate?: boolean; // false = render static (reduced motion)
}

// Splits a heading into words or chars and animates them in sequence.
export default function SplitText({
  text,
  tag: Tag = "h1",
  by = "word",
  delay = 0,
  stagger = STAGGER_WORD,
  className,
  animate = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  const units = by === "word"
    ? text.split(" ").map((w) => w + " ")
    : text.split("");

  useEffect(() => {
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const spans = ref.current?.querySelectorAll<HTMLSpanElement>("[data-unit]");
    if (!spans) return;

    gsap.fromTo(
      spans,
      { opacity: 0, y: "110%", clipPath: "inset(0 0 100% 0)" },
      {
        opacity: 1,
        y: "0%",
        clipPath: "inset(0 0 0% 0)",
        duration: DURATION_SLOW,
        ease: GSAP_EASE_OUT,
        stagger,
        delay,
      }
    );
  }, [animate, delay, stagger]);

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={className} aria-label={text}>
      {units.map((unit, i) => (
        <span
          key={i}
          data-unit
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}
        >
          <span style={{ display: "inline-block" }}>{unit}</span>
        </span>
      ))}
    </Tag>
  );
}
