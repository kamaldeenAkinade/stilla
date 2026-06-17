# Performance Addendum: Keeping All Four Sites Smooth and Fast

This applies to every site. The goal: animations that hold 60fps on a mid-range phone, and images that appear almost instantly. Treat every rule here as a build requirement, not a later optimization. Speed designed in is cheap; speed bolted on is expensive.

## 1. Why sites like this lag, and the fix in one line each

Animation jank: animating the wrong CSS properties forces the browser to recalculate layout every frame. Fix: only animate `transform` and `opacity`.

Image lag: shipping a 4000px photo into a 1200px slot. Fix: let next/image resize and serve modern formats, and never load offscreen images.

Scroll stutter: too many scroll listeners doing heavy work. Fix: one smooth-scroll engine (Lenis) driving GSAP, nothing else listening to raw scroll.

Slow first paint: huge JavaScript bundles loading before anything shows. Fix: code-split heavy libraries and load 3D or video only when needed.

## 2. Animation performance rules (non-negotiable)

- Animate only `transform` (translate, scale, rotate) and `opacity`. These run on the GPU and do not trigger layout. Never animate `width`, `height`, `top`, `left`, `margin`, or `box-shadow` in a scroll loop.
- Add `will-change: transform` only to elements actively animating, and remove it when done. Overusing it wastes memory and backfires.
- Use GSAP and ScrollTrigger as the single source of scroll animation. Do not also add your own `window.addEventListener('scroll')` handlers; competing scroll logic is a top cause of jank.
- For any pinned, scrubbed section, set `scrub` to a small smoothing number (around 0.5 to 1) rather than `true`. This adds a gentle catch-up that hides frame drops and feels more expensive.
- Debounce or throttle nothing by hand; let ScrollTrigger and Lenis manage the frame loop. Hand-rolled throttling usually makes it worse.
- Respect `prefers-reduced-motion`: when set, do not start Lenis, do not pin, and render static end states. This is both an accessibility rule and a guaranteed-smooth fallback for low-power devices.
- Keep the number of simultaneously animating elements modest. Staggering a hundred items at once is what melts phones. Animate groups, not every node.

## 3. Image performance rules

- Use next/image for every raster image. It automatically resizes to the slot, serves AVIF or WebP, and lazy-loads anything offscreen.
- Set `priority` only on the single above-the-fold hero image per page. Everything else lazy-loads by default. Marking many images priority defeats the purpose and slows first paint.
- Always provide width and height (or `fill` with a sized parent) so the browser reserves space and the page does not jump as images arrive. Zero layout shift is the target.
- Export source images at about twice their largest display size, then compress before committing (Squoosh by hand, or the `sharp` library in a script). A hero rarely needs to be wider than 2400px. Aim for under roughly 300KB per large image after compression; most should be far smaller.
- Provide a `blurDataURL` placeholder on hero and gallery images so a soft blur shows instantly while the full image streams in. This is the trick that makes image loading feel premium instead of empty.
- Prefer AVIF, fall back to WebP. next/image does this automatically; just do not commit giant PNGs as the source where a photo would be smaller as a compressed JPG or WebP.
- For full-bleed background images, still use next/image with `fill` and `object-fit: cover`, not a CSS `background-image`, so they get the same resizing and lazy-loading benefits.

## 4. Video rules (HYLO hero, Stilla steam)

- Keep hero and background videos short, muted, looped, and compressed. A few seconds at 1080p, H.264 or WebM, ideally under 2 to 3MB.
- Add `muted`, `playsinline`, `loop`, and `preload="metadata"` so mobile browsers autoplay without downloading the whole file up front.
- Provide a poster image so the first frame shows immediately while the video loads.
- For the HYLO scrubbed video, load it only on the hero, and consider loading it after first paint so the headline appears instantly.
- On reduced motion or slow connections, fall back to the poster still instead of the video.

## 5. Bundle and loading rules

- Code-split the heavy stuff. React Three Fiber, any 3D model, and the scrubbed-video logic should load with dynamic import and only on the page that uses them, never in the global bundle.
- Self-host fonts with next/font and subset them. Load at most two font families per site. Each extra weight is more download.
- Keep third-party scripts near zero. No analytics-heavy tags, no chat widgets, no font CDNs. Every external script is a tax on speed.
- Lazy-mount below-the-fold heavy sections so their JavaScript does not run until the user nears them.

## 6. Targets to verify before calling a site done

Run Lighthouse (mobile profile) and a real mid-range phone test. Hit these:
- Largest Contentful Paint under 2.5 seconds on a typical connection.
- Cumulative Layout Shift under 0.1 (effectively no jumping as things load).
- Interaction stays responsive; no long blocking tasks during scroll.
- Animations hold a steady frame rate while scrolling on a mid-range Android, not just on a laptop.
- Lighthouse performance score 90 or above on desktop, and as close as you can get on mobile given the imagery.

If a site misses these, the fix is almost always one of three things: an uncompressed image, an animation touching layout properties, or a heavy library loaded globally. Check those first, in that order.

## 7. A simple test habit

After each section is built, scroll it on a phone, not just the laptop. Jank shows up on phones first. Catching it section by section is easy; finding it after all four sites are built is not. Smoothness is a series of small disciplines, not a final polish pass.
