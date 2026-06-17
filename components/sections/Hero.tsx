"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import BreathingRing from "@/components/ui/BreathingRing";
import Steam from "@/components/ui/Steam";
import { EASE_OUT_EXPO, DURATION_SLOW } from "@/lib/animations";

export default function Hero() {
  return (
    <section
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden"
      style={{ backgroundColor: "var(--color-basalt)" }}
      aria-label="Hero"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-steam-bg.png"
          alt=""
          fill
          priority
          className="object-cover opacity-50"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgUE/8QAIhAAAQMEAgMAAAAAAAAAAAAAAQIDBAAFERIhMVH/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8Amco1Kztu6TFqXVuWQy7UGV8SmYpLQeUDt+nPkc1VPqBqe4aStEWHbZFvmB5TjkhlwpJSQQAkjB4PNKUoA//Z"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(43,52,55,0.3) 0%, rgba(43,52,55,0.7) 100%)" }}
        />
      </div>

      {/* Steam overlay */}
      <Steam className="absolute inset-0" opacity={0.22} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-10 px-6 text-center pt-20 md:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION_SLOW, ease: EASE_OUT_EXPO, delay: 0.4 }}
        >
          <h1
            className="text-[clamp(3rem,10vw,9rem)] leading-none font-thin tracking-[0.25em] text-[var(--color-steam)] uppercase"
            style={{ fontFamily: "var(--font-display)" }}
          >
            STILLA
          </h1>
          <p
            className="mt-4 text-xs tracking-[0.3em] uppercase text-[var(--color-stone)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Geothermal bathhouse · Reykjavík
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: DURATION_SLOW, ease: EASE_OUT_EXPO, delay: 1 }}
          className="flex flex-col items-center gap-3 text-[var(--color-stone)]"
        >
          <BreathingRing size={110} />
          <span className="text-[10px] tracking-[0.25em] uppercase opacity-60" style={{ fontFamily: "var(--font-display)" }}>
            scroll
          </span>
        </motion.div>
      </div>

      {/* Scroll cue chevron */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--color-stone)]"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
        aria-hidden
      >
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
          <path d="M1 1L9 9L17 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
}
