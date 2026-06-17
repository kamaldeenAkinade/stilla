# LEARN.md — Stilla

This file walks every piece of the Stilla codebase in the order the browser uses it. After reading this you should be able to change any color, word, or animation on the site yourself, and understand why the code is structured the way it is.

---

## 1. The browser starts here: `app/layout.tsx`

```tsx
import { Outfit, Lora } from "next/font/google";
import LenisProvider from "./LenisProvider";
import Nav from "@/components/ui/Nav";
```

`layout.tsx` is the frame around every page — like the frame of a picture that never changes even when you swap the picture. It does three things:

1. **Loads fonts.** `next/font/google` downloads Outfit and Lora at build time and bakes them into the site. No external font request when someone visits — faster and more private than a CDN link.
2. **Wraps everything in `LenisProvider`.** Lenis is the smooth-scroll engine. It has to start before anything else can scroll smoothly. Think of it as the engine you start before the car moves.
3. **Puts the `Nav` outside the page content** so it is always visible no matter which page you visit.

---

## 2. Smooth scroll: `app/LenisProvider.tsx` and `lib/lenis.ts`

```tsx
useEffect(() => {
  const lenis = initLenis();
  return () => { destroyLenis(); };
}, []);
```

`LenisProvider` is a client component (it runs in the browser, not during build). When it mounts it calls `initLenis()`.

Inside `lib/lenis.ts`, `initLenis` does two things worth understanding:

```ts
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => { lenis?.raf(time * 1000); });
```

- **`ScrollTrigger.update`**: Every time Lenis moves the page, it tells GSAP's scroll-trigger system where the page is. Without this, GSAP animations would fire at the wrong scroll position.
- **`gsap.ticker.add`**: Instead of using the browser's default animation loop, GSAP runs Lenis every frame. This keeps the two in perfect lockstep.

`prefers-reduced-motion` check: if the user's operating system is set to "reduce motion," `initLenis` returns `null` and nothing starts. The site still works; it just doesn't have the silky smooth scroll.

---

## 3. Design tokens: `styles/tokens.css`

```css
:root {
  --color-basalt: #2B3437;
  --color-ember: #C2502E;
  /* ... */
}
```

A "design token" is a name for a color or size. Instead of writing `#2B3437` in fifty places, we write `var(--color-basalt)` everywhere. If the brand changes its dark background, you edit one line and the whole site updates.

**Why not Tailwind classes?** Tailwind is good for layout utilities. But tokens like a site's exact brand ember color belong in CSS variables so they can be animated and referenced by JavaScript too (the temperature controller reads them).

---

## 4. Animation constants: `lib/animations.ts`

```ts
export const DURATION_SLOW = 1.4;
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
```

Every timed animation on the site uses these numbers. If something feels too fast, you change `DURATION_SLOW` once and every section it is used in adjusts. This is the "one hand made it" principle: consistent timing = premium feel.

---

## 5. Primitives: `components/primitives/`

Primitives are reusable animation building blocks. You compose them like LEGO to build sections.

### `Reveal.tsx`

```tsx
<Reveal delay={0.2} direction="up">
  <h2>...</h2>
</Reveal>
```

Reveal wraps any content and makes it fade and lift into view when it scrolls into the viewport. `useInView` from Framer Motion acts like a motion sensor on a stair: when the element steps into view, it triggers the animation.

Props:
- `delay` — how many seconds to wait before starting (useful for staggering multiple items)
- `direction` — which way to come from (`"up"`, `"left"`, `"none"`, etc.)
- `distance` — how far to travel (in pixels)

### `Parallax.tsx`

Moves its children at a slower or faster speed than the scroll. At `speed=0.4`, the child moves 40% as fast as the page scrolls, creating a depth illusion. Uses a GSAP `scrub` tween so it is tied directly to scroll position, not a timer.

### `Marquee.tsx`

An infinite horizontal ticker. It duplicates its children once, then GSAP moves the whole track at a constant speed and resets it seamlessly. One copy is always visible while the other is offscreen waiting.

### `SplitText.tsx`

Breaks a heading into individual words or characters, wraps each in a `<span>`, and animates them in sequence. The `clipPath` trick makes each word appear to slide up from behind a hidden floor — a classic editorial animation. Accessible: the element still has the full `aria-label` so screen readers read the whole sentence.

---

## 6. Shared UI: `components/ui/`

### `BreathingRing.tsx`

The signature component of Stilla. A GSAP timeline paces an SVG circle in and out:
- 4 seconds expand → 4 seconds hold → 6 seconds contract = ~14-second breath cycle

This matches real calming breathwork (slower exhale than inhale). The same component is used big in the hero and small in the footer — built once, reused everywhere. That is the "Open/Closed" principle: you extend its behaviour with the `size` prop, never by copying and rewriting it.

### `Steam.tsx`

Five SVG paths shaped like rising steam tendrils, blurred heavily with an SVG filter, animated upward with GSAP and faded to opacity 0. GSAP repeats the animation infinitely, staggering each tendril so they drift at different rates. Under reduced motion, they freeze.

### `Nav.tsx`

A fixed nav that sits above everything (`z-50`). `mix-blend-lighten` lets it interact with the dark background rather than covering it. `usePathname` from Next.js highlights the active link.

### `Footer.tsx`

Standard server component. Renders the address, a small BreathingRing, and the nav links again. Uses `new Date().getFullYear()` for the copyright year so it is always correct.

---

## 7. Content files: `content/`

### `content/ritual.ts`

```ts
export const RITUAL_STAGES: RitualStage[] = [
  { id: "sauna", celsius: 85, image: "/images/ritual-sauna.jpg", ... },
  ...
];
```

All copy, temperatures, image paths, and colour washes for the four ritual stages live here. Components receive this data as props. If you want to change "Enter the heat." to "Step into the heat.", you edit this file. You never touch the component. This is "dependency inversion": design and words do not live in the same place.

### `content/passes.ts`

Same idea for the three pass options. `featured: true` on the Sunday Member pass tells the `Passes` section to apply the ember-border treatment.

---

## 8. The temperature system: `lib/temperature.ts`

```ts
export function interpolateWash(progress: number): string { ... }
```

`progress` is a number from 0 (top of the ritual section) to 1 (bottom). At 0 it returns the sauna ember colour. At 0.33 it returns the plunge blue. In between it smoothly interpolates (like mixing paint). The `RitualJourney` section feeds its scroll progress into this function every frame and sets the result as the overlay colour.

`currentStageIndex(progress)` maps the same 0–1 range to which stage (0, 1, 2, or 3) is currently dominant, so the section can show the right image and text.

Disabled under `prefers-reduced-motion` — the section falls back to the first stage image and colour.

---

## 9. The centerpiece: `components/sections/RitualJourney.tsx`

This is the pinned, scrubbed temperature journey. Here is how it works:

```ts
ScrollTrigger.create({
  trigger: section,
  pin: sticky,
  scrub: 0.8,
  end: `+=${window.innerHeight * (stages.length + 0.5)}`,
  onUpdate: (self) => {
    setScrollProgress(self.progress);
    setActiveIndex(currentStageIndex(self.progress));
    washRef.current.style.backgroundColor = interpolateWash(self.progress);
  },
});
```

- **`pin: sticky`** — GSAP freezes the inner panel in the viewport while the outer section scrolls past it. Like a magazine spread that stays in view while the rest of the article scrolls.
- **`scrub: 0.8`** — Instead of jumping instantly to positions, the animation chases the scroll with a tiny lag (0.8 seconds). This hides frame drops and feels smooth.
- **`end`** — The pin lasts for four screen-heights (one per stage) plus a half-screen buffer.
- **`onUpdate`** — Called every frame during scroll. It: updates which stage index is active (causing React to re-render the text and image), smoothly changes the color wash via `interpolateWash`, and advances the thin left progress bar.

**Scroll affordance**: the `01 / 04` rail on the right always shows which stage you are on. The left progress bar fills as you scroll. A "scroll" cue stays visible until the last stage. All three satisfy the affordance rules from the foundation doc.

---

## 10. Pages: `app/`

Each file in `app/` is a Next.js route:

| File | URL |
|---|---|
| `app/page.tsx` | `/` |
| `app/ritual/page.tsx` | `/ritual` |
| `app/visit/page.tsx` | `/visit` |
| `app/membership/page.tsx` | `/membership` |

Pages are server components by default — they render on the server and send HTML. Client interactivity (GSAP, Lenis, React state) is isolated to the components marked `"use client"` at the top.

---

## 11. Images: `public/images/`

`next/image` wraps every `<img>` tag. What it does automatically:
- Resizes to the exact slot size so you never send a 4000px photo into a 400px card.
- Serves AVIF or WebP instead of JPG when the browser supports it (smaller files, same quality).
- Lazy-loads everything except the hero image (which has `priority`).
- Reserves space for the image so the page doesn't jump when it arrives (zero layout shift).

When images are not yet generated, the `imagePlaceholder` CSS gradient in `content/ritual.ts` fills the slot so the layout is never broken.

---

## Cheat sheet: "If I want to change X, I edit this file"

| What | Where |
|---|---|
| Brand colors | `styles/tokens.css` |
| Animation speed or easing | `lib/animations.ts` |
| Stage names, temperatures, copy | `content/ritual.ts` |
| Pass prices and includes | `content/passes.ts` |
| Breathing ring speed | `components/ui/BreathingRing.tsx` — the GSAP timeline durations |
| Steam opacity | Props: `<Steam opacity={0.22} />` in `sections/Hero.tsx` |
| Site metadata and fonts | `app/layout.tsx` |
| Scroll pin length | `RitualJourney.tsx` — `end` calculation |
| Temperature color interpolation | `lib/temperature.ts` — `STAGES` array |
| Nav links | `components/ui/Nav.tsx` — `links` array |
| Footer address | `components/ui/Footer.tsx` |
