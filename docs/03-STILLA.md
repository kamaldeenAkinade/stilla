# Stilla: Implementation Plan

A geothermal Nordic bathhouse on the edge of Reykjavík. The feeling: heat, cold, and silence, in that order. Read 00-FOUNDATION.md first.

This plan deliberately leans on full-bleed imagery and atmosphere, because the earlier version felt bland without it. Stilla is the most image-driven of the four. Steam, wood, stone, glacial water, and skin should fill the screen.

## 1. Big idea and signature moment

Big idea: the ritual is a temperature journey. The whole experience is hot, then cold, then warm, then still.

Signature moment, two parts working together:
1. Temperature-driven color and imagery. As the user scrolls through the ritual, the screen physically changes temperature: deep ember warmth in the sauna (85 degrees), a shock of pale glacial blue in the plunge (4 degrees), milky warm mineral tones in the lagoon (38 degrees), then a soft neutral hush for stillness. Background, image grade, and accent all shift with scroll. The body almost feels it.
2. The breathing pacer. A slow ring in the hero that expands and contracts at a real calming breath rate (about four seconds in, four seconds hold, longer out). It is hypnotic and sets the entire tempo of the site. Reuse it small in the footer as a signature.

Because the earlier sauna felt empty, the sauna section here is a full-bleed photographic environment with drifting real steam over it, not a flat color block.

## 2. Design tokens

- Colors: mist `#DEE3E5`, stone `#B7C0C3`, basalt `#2B3437`, steam `#F4F6F6`, ember (accent) `#C2502E`. Temperature states: hot `#C9603A` wash, cold `#9FC4CE` wash, warm `#D8B98A` wash, still neutral `#46555A`.
- Type: an ultralight geometric sans for display, set with very wide letterspacing (Outfit placeholder; consider a refined grotesque). A readable serif for the quiet body voice (Lora placeholder).
- Motion: the slowest of all four sites. Everything breathes.

## 3. Pages

- `/` Home: hero (breathing pacer plus steam), the ritual temperature journey, the passes, a closing testimonial, footer.
- `/ritual` The ritual in depth: each of the four stages as its own full-bleed chapter with imagery, temperature, timing, and guidance.
- `/visit` Practical: hours, what to bring, the silence policy, location, a map.
- `/membership` The Sunday Member story and pass options.

## 4. Section and animation spec

Hero. Pale mist background. The wordmark STILLA in wide ultralight caps. Behind it, drifting steam (use a looping muted video of real steam, or an animated noise shader, set low opacity) so the hero already feels atmospheric, not flat. The breathing ring sits below, pacing the page. Steam drifts slowly; reduced motion freezes it to a still soft gradient.

Ritual temperature journey. The centerpiece. Pinned and scrubbed, four stages. As the user scrolls:
- The full-bleed background image cross-dissolves between sauna, plunge, lagoon, and stillness.
- The temperature wash and accent interpolate hot to cold to warm to neutral.
- A large temperature number (85, 4, 38) counts as you arrive at each stage.
- A vertical progress rail on the side shows `01 / 04` and fills, so the affordance rule is satisfied and the user always knows more is coming.
- A persistent soft scroll cue stays until stillness.
This single section is where the sauna no longer looks bland: it is now a moody, full-screen, temperature-shifting cinema.

Passes. Three cards (Single Ritual, Sunday Member featured, Twilight Pair) with quiet hover lift. Reuse `<Reveal>`.

Closing. A single testimonial over a dark steam image, the breathing ring reappearing small, then footer.

## 5. Component breakdown

`sections/Hero.tsx`, `sections/RitualJourney.tsx`, `sections/Passes.tsx`, `sections/Closing.tsx`, `ui/Nav.tsx`, `ui/Footer.tsx`, `ui/BreathingRing.tsx` (used in hero and footer, built once), `ui/Steam.tsx` (the steam layer, built once), `lib/temperature.ts` (scroll-to-temperature controller, isolated like Casa Almar's light controller), `primitives/*` shared. Stage data in `content/ritual.ts` (typed: name, temp, blurb, image). Pass data in `content/passes.ts`.

The breathing ring and the steam layer are each their own component used in more than one place, which is exactly why they are built once and reused (Open/Closed).

## 6. Visual assets and generation prompts

Style lock: `moody Nordic wellness photography, low soft light, steam and mist, wet stone and pale wood, Icelandic geothermal atmosphere, quiet and cinematic, fine grain, no text, no logos`.

### hero-steam-bg (video preferred, or image)
- Purpose: hero atmosphere behind the wordmark.
- Aspect: 16:9, short seamless loop if video.
- Prompt (image or video keyframe): `Soft white steam drifting slowly across a dark basalt and pale mist background, volumetric light, very low contrast, calm, [style lock]`. For video, generate a 6 to 10 second seamless loop of slowly drifting steam in your Seedance or Higgsfield setup.

### ritual-sauna.png
- Purpose: the 85 degree stage, full-bleed. This is the one that must not look bland.
- Aspect: 16:9.
- Prompt: `Interior of a dark Nordic sauna, heat-treated wood benches, a stone heater glowing faintly, thick warm steam catching low amber light, a single small window, deeply atmospheric, [style lock]`.

### ritual-plunge.png
- Purpose: the 4 degree stage.
- Aspect: 16:9.
- Prompt: `Glacial cold plunge pool, pale blue near-freezing water, mist rising off the surface, wet dark stone surround, sharp cold light, [style lock]`.

### ritual-lagoon.png
- Purpose: the 38 degree stage.
- Aspect: 16:9.
- Prompt: `Outdoor geothermal mineral lagoon, milky pale blue water steaming gently, low Icelandic sky, soft warm light on the water surface, [style lock]`.

### ritual-stillness.png
- Purpose: the final hush stage.
- Aspect: 16:9.
- Prompt: `Quiet relaxation room with wool blankets on low wooden loungers, warm tea on a tray, soft diffuse light, total calm, [style lock]`.

### closing-steam.png
- Purpose: dark testimonial background.
- Aspect: 16:9.
- Prompt: `Near-black image of faint steam and a sliver of warm light, mostly dark, room for text, [style lock]`.

### og-stilla.png
- Aspect: 1200x630.
- Prompt: `Stilla bathhouse mood, dark sauna glow and drifting steam, space for text, [style lock]`.

## 7. Content notes

Keep the existing voice (heat, cold, silence; phone in the locker; nervous system thanks you). Prices in ISK. No em-dashes, no horizontal rules. No superlatives.

## 8. Project-specific acceptance checks

- The sauna stage is a full-bleed cinematic image with a moving steam layer, not a flat color. The bland version is gone.
- The ritual journey is scroll-scrubbed, shows a `01/04` rail, counts temperatures, and keeps a scroll cue until stillness.
- The breathing ring paces at a real calming breath rate and appears in both hero and footer from one component.
- Temperature controller is isolated in `lib/temperature.ts` and disabled under reduced motion (falls back to neutral).
- Stage and pass data come from `content/`.
- LEARN.md produced.
