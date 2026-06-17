// Centralised animation tokens — import these everywhere, never invent local values

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const;
export const EASE_IN_OUT_SINE = [0.37, 0, 0.63, 1] as const;

// GSAP string form
export const GSAP_EASE_OUT = "power4.out";
export const GSAP_EASE_SLOW = "power2.inOut";
export const GSAP_EASE_BREATH = "sine.inOut";

export const DURATION_FAST = 0.4;
export const DURATION_MED = 0.8;
export const DURATION_SLOW = 1.4;
export const DURATION_VERY_SLOW = 2.2;

export const STAGGER_WORD = 0.06;
export const STAGGER_ITEM = 0.12;

// Framer Motion variants
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION_SLOW,
      ease: EASE_OUT_EXPO,
      delay,
    },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: DURATION_MED,
      ease: EASE_OUT_QUART,
      delay,
    },
  }),
};
