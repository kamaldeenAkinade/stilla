import type { Metadata } from "next";
import Reveal from "@/components/primitives/Reveal";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "Visit — Stilla",
  description: "Hours, what to bring, the silence policy, and how to find us.",
};

const hours = [
  { day: "Monday – Friday", time: "08:00 – 22:00" },
  { day: "Saturday", time: "07:00 – 23:00" },
  { day: "Sunday", time: "07:00 – 22:00" },
];

const whatToBring = [
  "A swimsuit",
  "Yourself",
  "Nothing else — we provide towels, robes, and sandals",
];

const silencePolicy = [
  "Phones go in the locker when you enter.",
  "Voice level: low enough that the person next to you can hear their own thoughts.",
  "No music in the communal areas.",
  "The relaxation room is silent.",
];

export default function VisitPage() {
  return (
    <>
      <section
        className="relative px-8 md:px-16 pt-36 pb-20"
        style={{ backgroundColor: "var(--color-basalt)" }}
      >
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-ember)] mb-3" style={{ fontFamily: "var(--font-display)" }}>
            Plan your visit
          </p>
          <h1
            className="text-[clamp(2.5rem,7vw,6rem)] font-thin tracking-[0.1em] text-[var(--color-steam)] leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Find us.
            <br />Find stillness.
          </h1>
        </Reveal>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-white/10" style={{ backgroundColor: "var(--color-basalt)" }}>

        {/* Hours */}
        <Reveal className="px-8 md:px-16 py-16 border-b md:border-b-0 md:border-r border-white/10">
          <h2 className="text-xs tracking-[0.3em] uppercase text-[var(--color-ember)] mb-8" style={{ fontFamily: "var(--font-display)" }}>
            Hours
          </h2>
          <ul className="space-y-4">
            {hours.map(({ day, time }) => (
              <li key={day} className="flex justify-between gap-4">
                <span className="text-sm text-[var(--color-stone)]" style={{ fontFamily: "var(--font-body)" }}>{day}</span>
                <span className="text-sm text-[var(--color-mist)]" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.1em" }}>{time}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* What to bring */}
        <Reveal delay={0.1} className="px-8 md:px-16 py-16 border-b border-white/10">
          <h2 className="text-xs tracking-[0.3em] uppercase text-[var(--color-ember)] mb-8" style={{ fontFamily: "var(--font-display)" }}>
            What to bring
          </h2>
          <ul className="space-y-3">
            {whatToBring.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-[var(--color-stone)]" style={{ fontFamily: "var(--font-body)" }}>
                <span className="text-[var(--color-ember)] shrink-0">—</span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Silence policy */}
        <Reveal delay={0.05} className="px-8 md:px-16 py-16 border-b md:border-r border-white/10">
          <h2 className="text-xs tracking-[0.3em] uppercase text-[var(--color-ember)] mb-8" style={{ fontFamily: "var(--font-display)" }}>
            Silence policy
          </h2>
          <ul className="space-y-4">
            {silencePolicy.map((rule) => (
              <li key={rule} className="flex gap-3 text-sm text-[var(--color-stone)] leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
                <span className="text-[var(--color-ember)] shrink-0 mt-0.5">—</span>
                {rule}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Location */}
        <Reveal delay={0.1} className="px-8 md:px-16 py-16 border-b border-white/10">
          <h2 className="text-xs tracking-[0.3em] uppercase text-[var(--color-ember)] mb-8" style={{ fontFamily: "var(--font-display)" }}>
            Location
          </h2>
          <address className="not-italic space-y-2 text-sm text-[var(--color-stone)]" style={{ fontFamily: "var(--font-body)" }}>
            <p>Bæjarháls 1</p>
            <p>110 Reykjavík, Iceland</p>
            <p className="pt-4">
              <a
                href="mailto:hello@stilla.is"
                className="text-[var(--color-mist)] hover:text-white transition-colors underline underline-offset-4"
              >
                hello@stilla.is
              </a>
            </p>
          </address>
          <p className="mt-6 text-xs text-white/30 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
            Parking is available on-site. Bus lines 12 and 18 stop two minutes walk from the entrance.
          </p>
        </Reveal>
      </div>

      <Footer />
    </>
  );
}
