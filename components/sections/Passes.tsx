import Reveal from "@/components/primitives/Reveal";
import { PASSES } from "@/content/passes";

function formatISK(amount: number) {
  return amount.toLocaleString("is-IS") + " ISK";
}

export default function Passes() {
  return (
    <section
      className="relative py-28 px-6 md:px-12"
      style={{ backgroundColor: "var(--color-basalt)" }}
      aria-label="Passes"
    >
      <Reveal>
        <p
          className="text-xs tracking-[0.3em] uppercase mb-3 text-[var(--color-ember)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Entry
        </p>
        <h2
          className="text-[clamp(2rem,5vw,4rem)] font-thin tracking-[0.1em] text-[var(--color-steam)] mb-16"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Choose your ritual.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {PASSES.map((pass, i) => (
          <Reveal key={pass.id} delay={i * 0.12} direction="up">
            <article
              className={`relative flex flex-col p-8 border transition-all duration-500 group hover:-translate-y-1 ${
                pass.featured
                  ? "border-[var(--color-ember)]/40 bg-[var(--color-ember)]/5"
                  : "border-white/10 hover:border-white/20"
              }`}
              aria-label={pass.name}
            >
              {pass.featured && (
                <span
                  className="absolute -top-px left-8 px-3 py-1 text-[9px] tracking-widest uppercase bg-[var(--color-ember)] text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Most chosen
                </span>
              )}

              <h3
                className="text-lg tracking-[0.15em] uppercase font-thin text-[var(--color-mist)] mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {pass.name}
              </h3>

              <p
                className="text-xs text-[var(--color-stone)] mb-6 leading-relaxed"
                style={{ fontFamily: "var(--font-body)", fontStyle: "italic" }}
              >
                {pass.tagline}
              </p>

              <ul className="flex-1 space-y-2 mb-8">
                {pass.includes.map((item) => (
                  <li
                    key={item}
                    className="text-xs text-[var(--color-stone)] flex items-start gap-2"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    <span className="text-[var(--color-ember)] mt-0.5 shrink-0" aria-hidden>—</span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <p
                  className="text-2xl font-thin tracking-wide text-[var(--color-mist)] mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {formatISK(pass.priceISK)}
                </p>
                <button
                  className={`w-full py-3 text-xs tracking-[0.2em] uppercase border transition-colors duration-300 ${
                    pass.featured
                      ? "bg-[var(--color-ember)] border-[var(--color-ember)] text-white hover:bg-transparent hover:text-[var(--color-ember)]"
                      : "border-white/20 text-[var(--color-stone)] hover:border-[var(--color-ember)] hover:text-[var(--color-ember)]"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                  aria-label={`Book ${pass.name}`}
                >
                  Book now
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
