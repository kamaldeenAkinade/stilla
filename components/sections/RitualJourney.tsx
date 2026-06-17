"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Steam from "@/components/ui/Steam";
import { RITUAL_STAGES } from "@/content/ritual";
import { interpolateWash, currentStageIndex } from "@/lib/temperature";
import { GSAP_EASE_SLOW } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

export default function RitualJourney() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const stages = RITUAL_STAGES;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: `+=${window.innerHeight * (stages.length + 0.5)}`,
      pin: sticky,
      scrub: 0.5,
      onUpdate: (self) => {
        const p = self.progress;
        setScrollProgress(p);
        setActiveIndex(currentStageIndex(p));

        // Animate color wash
        if (washRef.current) {
          washRef.current.style.backgroundColor = interpolateWash(p);
        }
        // Animate progress bar
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleY(${p})`;
        }
      },
    });

    return () => { st.kill(); };
  }, [stages.length]);

  const stage = stages[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: `${(stages.length + 1.5) * 100}vh` }}
      aria-label="Ritual temperature journey"
    >
      {/* Sticky viewport-height panel */}
      <div ref={stickyRef} className="relative h-screen overflow-hidden">
        {/* Background images — all loaded, opacity controlled by active state */}
        {stages.map((s, i) => (
          <div
            key={s.id}
            className="absolute inset-0 transition-opacity duration-[400ms]"
            style={{
              opacity: i === activeIndex ? 1 : 0,
              background: s.imagePlaceholder,
            }}
          >
            <Image
              src={s.image}
              alt={s.name}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
        ))}

        {/* Temperature colour wash */}
        <div
          ref={washRef}
          className="absolute inset-0 mix-blend-color opacity-30 transition-none pointer-events-none"
          style={{ backgroundColor: stage.wash }}
          aria-hidden
        />

        {/* Dark gradient for text legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 60%)" }}
          aria-hidden
        />

        {/* Steam overlay on sauna stage */}
        {activeIndex === 0 && <Steam className="absolute inset-0" opacity={0.25} />}

        {/* Temperature number — floats independently above text, never overlaps */}
        {stage.celsius > 0 && (
          <p
            className="absolute text-[clamp(5rem,18vw,11rem)] leading-none font-thin tracking-[-0.02em] text-white/15 pointer-events-none select-none"
            style={{
              fontFamily: "var(--font-display)",
              top: "clamp(4rem, 12vh, 7rem)",
              left: "clamp(1.5rem, 6vw, 5rem)",
            }}
            aria-hidden
          >
            {stage.celsius}°
          </p>
        )}

        {/* Stage content — sits in lower half, never touches the number */}
        <div className="absolute inset-0 flex flex-col justify-end pb-[18vh]" style={{ paddingLeft: "clamp(1.5rem, 6vw, 5rem)", paddingRight: "clamp(4rem, 18vw, 8rem)", maxWidth: "42rem" }}>
          <div>
            <p
              className="text-xs tracking-[0.3em] uppercase mb-3"
              style={{ fontFamily: "var(--font-display)", color: stage.accent }}
            >
              {String(activeIndex + 1).padStart(2, "0")} — {stage.name}
              {stage.celsius > 0 ? ` · ${stage.celsius}°C` : ""}
            </p>
            <h2
              className="text-[clamp(1.6rem,4vw,3.2rem)] leading-tight font-thin text-white mb-5"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.05em" }}
            >
              {stage.headline}
            </h2>
            <p
              className="text-sm leading-relaxed text-white/70 max-w-sm"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {stage.body}
            </p>
            <p
              className="mt-4 text-xs tracking-widest uppercase text-white/40"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {stage.duration}
            </p>
          </div>
        </div>

        {/* Vertical progress rail */}
        <div
          className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 md:gap-4"
          aria-label={`Stage ${activeIndex + 1} of ${stages.length}`}
        >
          {stages.map((s, i) => (
            <div key={s.id} className="flex flex-col items-center gap-1">
              <span
                className="text-[9px] tracking-widest uppercase"
                style={{
                  fontFamily: "var(--font-display)",
                  color: i === activeIndex ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.25)",
                  transition: "color 0.4s",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div
                className="w-px h-8"
                style={{
                  backgroundColor: i === activeIndex ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.15)",
                  transition: "background-color 0.4s",
                }}
              />
            </div>
          ))}
          <span
            className="text-[9px] tracking-widest uppercase text-white/25"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {String(stages.length).padStart(2, "0")}
          </span>
        </div>

        {/* Thin left progress bar */}
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-white/10" aria-hidden>
          <div
            ref={progressBarRef}
            className="w-full origin-top bg-[var(--color-ember)]"
            style={{ height: "100%", transform: "scaleY(0)", transition: "none" }}
          />
        </div>

        {/* Scroll cue — fades when reaching stillness */}
        {activeIndex < stages.length - 1 && (
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
            aria-hidden
          >
            <span className="text-[9px] tracking-widest uppercase" style={{ fontFamily: "var(--font-display)" }}>
              scroll
            </span>
            <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
              <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
        )}
      </div>
    </section>
  );
}
