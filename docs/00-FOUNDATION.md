# Foundation: Shared Standards for All Four Premium Sites

This document is the shared base for the four site plans (Maison Odé, Casa Almar, Stilla, HYLO One). Read this first. Each project plan assumes everything here and only adds what is unique to that site.

The bar: every site should feel like a $10k agency build. That feeling does not come from more effects. It comes from one strong idea per site, buttery smooth scrolling, type and spacing handled with restraint, and one signature moment that makes a viewer stop. Reach for that, not for noise.

## 1. The stack (identical across all four sites, so you learn it once)

- Next.js (App Router) with TypeScript. Multi-page, fast, native to Vercel.
- Tailwind CSS for styling, with a custom design-token layer per site (colors, fonts, spacing live in `tailwind.config.ts` and a `tokens.css`, never hardcoded in components).
- GSAP with the ScrollTrigger plugin for scroll-driven animation. This is the agency-standard tool for the "mind-blowing" scroll work.
- Lenis for smooth scrolling. This single library is the secret behind why Awwwards sites feel different from normal sites. It replaces the browser's stiff native scroll with a smooth, weighted one. Install it once, wrap the app, and every scroll animation instantly feels premium.
- Framer Motion (the `motion` package) for component-level animation: page transitions, hover states, things that enter on mount.
- next/font for self-hosted fonts (faster, no layout shift, better privacy than Google Fonts CDN).
- next/image for all raster images (automatic resizing, lazy loading, modern formats).

Optional per site, only where the plan calls for it:
- React Three Fiber plus drei, for true 3D (used only in HYLO, optional).
- A scrubbed `<video>` technique for the HYLO vehicle turntable (preferred over 3D for simplicity).

## 2. Why multi-page, not one long page

A single scroll page is fine for a teaser. A premium brand site has rooms you can walk into. Each site below has a small set of real pages (home plus two to four others). This also makes the work read as a real site in your portfolio, not a landing page. Routing is just folders in the Next.js `app` directory, so this costs almost nothing once the components exist.

## 3. Software engineering principles, applied (not as buzzwords)

These are the rules Claude Code should follow while building. Each one has a concrete meaning here.

Single Responsibility. Every section of a page is its own component in its own file (`Hero.tsx`, `Collection.tsx`, `Footer.tsx`). A component renders one thing and owns one job. If a file is doing layout and data fetching and animation setup all at once, split it.

Open for extension, closed for modification. Build a small set of reusable animation primitives once, then reuse them everywhere through props instead of rewriting animation logic per section. Minimum primitives to build first:
- `<Reveal>`: fades and lifts its children in when they scroll into view. Props control delay, direction, distance.
- `<Parallax>`: moves its children at a different speed than the scroll. Prop controls speed.
- `<Marquee>`: an infinite horizontal ticker. Prop controls speed and direction.
- `<SplitText>`: splits a heading into words or letters so they can animate in sequence.
Every fancy effect on every site is composed from these plus GSAP timelines. You modify behavior by passing props, you do not edit the primitive.

Dependency inversion (content separated from presentation). No copy, price, or product detail is hardcoded inside a component. Each site keeps its content in a typed data file (for example `content/collection.ts`) and components receive it as props. This means the same `ProductCard` component renders any product, and you could later swap the data source for a CMS without touching the component. It also makes the site translatable and easy to edit.

Interface segregation and typing. Every component has a TypeScript `Props` type. Types are small and specific. No `any`. This is what lets you read and debug the code later with confidence.

DRY through tokens. Colors, font sizes, spacing, and easing curves are defined once as design tokens and referenced everywhere. Changing the brand accent is a one-line change, not a find-and-replace.

Composition over inheritance. This is the React way. Build small components and nest them. Never reach for class inheritance.

Folder shape every site follows:
```
app/                  (routes: each folder is a page)
  layout.tsx          (fonts, smooth-scroll provider, metadata)
  page.tsx            (home, composed of section components)
  [other pages]/page.tsx
components/
  sections/           (Hero, Collection, etc, one job each)
  primitives/         (Reveal, Parallax, Marquee, SplitText)
  ui/                 (Button, Nav, Footer)
lib/
  animations.ts       (shared GSAP timelines and easing tokens)
  lenis.ts            (smooth scroll setup)
content/              (typed data: copy, products, rooms)
styles/
  tokens.css          (design tokens as CSS variables)
public/
  images/             (generated visuals go here)
```

## 4. The animation engine (build this once, in this order)

1. Smooth scroll first. Create `lib/lenis.ts` and a client provider that starts Lenis and connects it to GSAP ScrollTrigger so the two stay in sync. Wrap the app in `layout.tsx`. Nothing else animates correctly until this exists. Honor `prefers-reduced-motion`: if the user asks for reduced motion, do not start Lenis and disable scroll animations.
2. Build the four primitives in `components/primitives`.
3. Centralize easing and durations in `lib/animations.ts` as named tokens (for example `EASE_OUT`, `DURATION_SLOW`). Components import these, never invent their own. This is what makes the whole site feel like one hand made it.
4. Only then build sections, composing primitives and timelines.

Animation taste rules (this is where premium is won or lost):
- Motion should feel weighted and slow, not snappy and fast. Long eases, generous durations.
- One signature moment per site does the heavy lifting. Everything else is quiet support.
- Never animate everything at once on load. Stagger, and let the eye land somewhere first.
- Every animated element must have a finished resting state that looks right even with motion off.
- Test on a mid-range phone. If it stutters, simplify until it does not.

## 5. Scroll affordance rules (this fixes the HYLO problem everywhere)

Any time the page pins a section and changes its content as the user scrolls, the user must always be able to tell that more is coming. This is a hard rule for all four sites, not just HYLO.
- Show persistent progress during any pinned section: a thin vertical progress bar, or a counter like `01 / 03` that visibly advances. Progress that is visibly incomplete is the signal "keep going."
- Keep a small, persistent scroll cue (a slow down-chevron or a short "scroll" label) visible until the pinned section reaches its last state, then let it fade.
- Drive pinned content with ScrollTrigger `scrub`, so content moves continuously and proportionally with the scroll wheel. Continuous motion proves to the user that scrolling is doing something. Avoid hard snapping between states with nothing happening in between.
- Never pin a section so long that the user scrolls and sees no change. Tie each state to a clear, short fraction of the pin distance.
- The HYLO plan applies all of this in detail. Do the same anywhere else a section pins.

## 6. Visuals: generate them, then drop them in

You will generate all imagery with AI tools (Midjourney, Flux, or your Higgsfield and Seedance setup). Each project plan lists every asset with a ready prompt, an aspect ratio, a target filename, and where it is used. Workflow:
1. Generate each asset from the provided prompt. Keep a consistent look within a site by reusing the same style phrases (each plan gives a "style lock" line to paste into every prompt for that site).
2. Export at roughly twice the display size for sharpness on retina screens, then compress (use Squoosh or `sharp`) to keep pages fast.
3. Save into `public/images/` with the filename the plan specifies.
4. `next/image` handles the rest.

If a generated asset is not ready yet, the component should still render with a tasteful solid or gradient placeholder using the site tokens, so the layout is never broken while you iterate.

## 7. Deployment: GitHub then Vercel (same steps for each site)

Use four separate repositories, one per site. Separate repos deploy independently, look cleaner on your GitHub profile, and let each site have its own domain later.

For each site:
1. `npx create-next-app@latest <site-name>` (TypeScript, App Router, Tailwind yes, ESLint yes).
2. Build per the plan.
3. `git init`, commit, create a new GitHub repo, push.
4. On Vercel: New Project, import the repo, accept the detected Next.js settings, deploy. No environment variables are needed for these (no database).
5. Optional later: add a custom subdomain in Vercel project settings.

Commit in small, labelled steps (for example "add Hero section", "wire smooth scroll", "add Collection scroll animation") so your history is readable and you can roll back cleanly.

## 8. Required learning deliverable: LEARN.md (ELI7)

After each site is built, Claude Code must produce a `LEARN.md` in that repo that explains the code in plain language a curious seven year old could follow. This is a graded deliverable, not an afterthought. Rules for it:
- Walk the project in the order the browser uses it: layout first, then the smooth-scroll setup, then each primitive, then each section.
- For each significant block of code, show the code, then explain in one or two plain sentences what it does and why, using everyday analogies (for example, "ScrollTrigger is like a motion sensor on a stair: when you step on a certain step, it turns a light on").
- Define every new term the first time it appears, in one sentence.
- Explain the SOLID choices when they show up ("we put the words in a separate file so the design and the writing never get tangled").
- End with a short "if you want to change X, edit this file" cheat sheet.
The goal: after reading LEARN.md, you could change any color, word, or animation on the site yourself, and you would understand why the structure is the way it is.

## 9. Quality floor (every site must pass before it is called done)

- Lighthouse: performance 90 or above on desktop, no accessibility errors.
- Works and looks intentional down to a 375px phone width.
- Keyboard focus is visible on every interactive element.
- `prefers-reduced-motion` disables scroll animation and Lenis, and the site still reads well.
- No layout shift on load (fonts and images reserved).
- Every pinned or scroll-driven section follows the affordance rules in section 5.
- No hardcoded colors or copy inside components.
