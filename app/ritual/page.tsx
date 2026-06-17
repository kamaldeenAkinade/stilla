import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/primitives/Reveal";
import Footer from "@/components/ui/Footer";
import { RITUAL_STAGES } from "@/content/ritual";

export const metadata: Metadata = {
  title: "The Ritual — Stilla",
  description: "Four temperatures. One hour. The temperature journey explained.",
};

export default function RitualPage() {
  return (
    <>
      {/* Page hero */}
      <section
        className="relative flex items-end min-h-[50vh] px-8 md:px-16 pb-16 pt-32"
        style={{ backgroundColor: "var(--color-basalt)" }}
      >
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-ember)] mb-3" style={{ fontFamily: "var(--font-display)" }}>
            The ritual
          </p>
          <h1
            className="text-[clamp(2.5rem,7vw,6rem)] font-thin tracking-[0.1em] text-[var(--color-steam)] leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Four temperatures.
            <br />One hour.
          </h1>
        </Reveal>
      </section>

      {/* Stage chapters */}
      {RITUAL_STAGES.map((stage, i) => (
        <section
          key={stage.id}
          className="relative min-h-screen flex flex-col md:flex-row overflow-hidden"
          style={{ backgroundColor: "var(--color-basalt)" }}
          aria-label={stage.name}
        >
          {/* Image half */}
          <div className="relative w-full md:w-1/2 h-64 md:h-auto" style={{ background: stage.imagePlaceholder }}>
            <Image
              src={stage.image}
              alt={stage.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.2)" }} />
          </div>

          {/* Text half */}
          <div className="flex-1 flex flex-col justify-center px-10 md:px-16 py-16 md:py-24">
            <Reveal delay={0.1}>
              {stage.celsius > 0 && (
                <p
                  className="text-[5rem] leading-none font-thin text-white/10 mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                  aria-hidden
                >
                  {stage.celsius}°
                </p>
              )}
              <p
                className="text-xs tracking-[0.3em] uppercase mb-4"
                style={{ fontFamily: "var(--font-display)", color: stage.accent }}
              >
                Stage {String(i + 1).padStart(2, "0")} — {stage.name}
              </p>
              <h2
                className="text-[clamp(1.6rem,3.5vw,2.8rem)] font-thin tracking-[0.05em] text-[var(--color-steam)] mb-6 leading-snug"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stage.headline}
              </h2>
              <p
                className="text-sm leading-loose text-[var(--color-stone)] max-w-sm"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {stage.body}
              </p>
              <p
                className="mt-6 text-xs tracking-widest uppercase text-white/30"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Suggested time: {stage.duration}
              </p>
            </Reveal>
          </div>
        </section>
      ))}

      <Footer />
    </>
  );
}
