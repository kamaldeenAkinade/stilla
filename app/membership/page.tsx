import type { Metadata } from "next";
import Reveal from "@/components/primitives/Reveal";
import Passes from "@/components/sections/Passes";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "Membership — Stilla",
  description: "The Sunday Member story. One ritual, every week.",
};

export default function MembershipPage() {
  return (
    <>
      {/* Page hero */}
      <section
        className="relative px-8 md:px-16 pt-36 pb-20"
        style={{ backgroundColor: "var(--color-basalt)" }}
      >
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-ember)] mb-3" style={{ fontFamily: "var(--font-display)" }}>
            Membership
          </p>
          <h1
            className="text-[clamp(2.5rem,7vw,6rem)] font-thin tracking-[0.1em] text-[var(--color-steam)] leading-none mb-10"
            style={{ fontFamily: "var(--font-display)" }}
          >
            The Sunday
            <br />Member.
          </h1>
        </Reveal>
        <Reveal delay={0.15} direction="none">
          <p
            className="max-w-lg text-base leading-relaxed text-[var(--color-stone)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Some people come once and it changes something. Some people come back the next Sunday, and the one after, until the ritual is simply part of how they hold the week together.
          </p>
          <p
            className="max-w-lg text-base leading-relaxed text-[var(--color-stone)] mt-4"
            style={{ fontFamily: "var(--font-body)" }}
          >
            The Sunday Member pass is for those people. One morning a week, the same quiet hour, the same temperature journey. The membership pays for itself in two visits.
          </p>
        </Reveal>
      </section>

      {/* What members say */}
      <section
        className="px-8 md:px-16 py-16 border-t border-white/10"
        style={{ backgroundColor: "var(--color-basalt)" }}
      >
        <div className="max-w-2xl">
          <Reveal>
            <blockquote>
              <p
                className="text-lg leading-loose text-[var(--color-stone)] mb-4"
                style={{ fontFamily: "var(--font-body)", fontStyle: "italic" }}
              >
                &ldquo;Sunday morning used to be the most anxious time of the week. Now it is the quietest.&rdquo;
              </p>
              <footer>
                <cite className="text-xs tracking-[0.2em] uppercase text-white/30 not-italic" style={{ fontFamily: "var(--font-display)" }}>
                  — Sunday Member, since 2022
                </cite>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* All passes */}
      <Passes />

      <Footer />
    </>
  );
}
