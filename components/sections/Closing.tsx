import Image from "next/image";
import Reveal from "@/components/primitives/Reveal";
import BreathingRing from "@/components/ui/BreathingRing";

const testimonial = {
  quote:
    "I came in wound up from a week that had not stopped. I left without words for what happened, only that something had been put back in order.",
  attribution: "Sunday Member, since 2023",
};

export default function Closing() {
  return (
    <section
      className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden"
      aria-label="Testimonial"
    >
      {/* Dark steam background */}
      <div className="absolute inset-0">
        <Image
          src="/images/closing-steam.png"
          alt=""
          fill
          className="object-cover opacity-60"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARC AAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgcF/8QAIBAAAQMDBQAAAAAAAAAAAAAAAQIDBBEABSExQv/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwDW2LGktJKFONJKFuNpJBCeQqU4XFqcUo5VVKUpUlSlKVJJJJJP/Z"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.7) 100%)" }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl">
        <Reveal>
          <BreathingRing size={64} className="text-[var(--color-stone)] mb-10 mx-auto" />
        </Reveal>

        <Reveal delay={0.2}>
          <blockquote>
            <p
              className="text-[clamp(1.1rem,3vw,1.8rem)] font-thin leading-relaxed text-white/90 mb-8"
              style={{ fontFamily: "var(--font-body)", fontStyle: "italic" }}
            >
              &ldquo;{testimonial.quote}&rdquo;
            </p>
            <footer>
              <cite
                className="text-xs tracking-[0.25em] uppercase text-[var(--color-stone)] not-italic"
                style={{ fontFamily: "var(--font-display)" }}
              >
                — {testimonial.attribution}
              </cite>
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
