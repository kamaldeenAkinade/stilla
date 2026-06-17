// Controls the temperature-driven color wash as the user scrolls through the ritual.
// Isolated here so RitualJourney.tsx is pure layout and this file owns the color logic.

export interface TemperatureStage {
  name: string;
  celsius: number;
  wash: string; // CSS color value for the overlay
  accent: string;
  index: number; // 0-based
  total: number;
}

export const STAGES: TemperatureStage[] = [
  { name: "Sauna", celsius: 85, wash: "#C9603A", accent: "#C2502E", index: 0, total: 4 },
  { name: "Plunge", celsius: 4, wash: "#9FC4CE", accent: "#7AAAB8", index: 1, total: 4 },
  { name: "Lagoon", celsius: 38, wash: "#D8B98A", accent: "#C9A070", index: 2, total: 4 },
  { name: "Stillness", celsius: 0, wash: "#46555A", accent: "#8A9EA5", index: 3, total: 4 },
];

// Given a scrub progress value 0–1 across all four stages,
// returns a linearly interpolated CSS color between the two surrounding stage washes.
export function interpolateWash(progress: number): string {
  const total = STAGES.length;
  const scaled = progress * (total - 1);
  const from = Math.floor(scaled);
  const to = Math.min(from + 1, total - 1);
  const t = scaled - from;

  const c1 = hexToRgb(STAGES[from].wash);
  const c2 = hexToRgb(STAGES[to].wash);
  if (!c1 || !c2) return STAGES[from].wash;

  const r = Math.round(c1.r + (c2.r - c1.r) * t);
  const g = Math.round(c1.g + (c2.g - c1.g) * t);
  const b = Math.round(c1.b + (c2.b - c1.b) * t);

  return `rgb(${r},${g},${b})`;
}

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
    : null;
}

// Given progress 0–1, returns current stage index
export function currentStageIndex(progress: number): number {
  return Math.min(Math.floor(progress * STAGES.length), STAGES.length - 1);
}
