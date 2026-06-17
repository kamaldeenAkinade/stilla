export interface RitualStage {
  id: string;
  name: string;
  celsius: number;
  duration: string; // suggested time in the stage
  headline: string;
  body: string;
  image: string;           // path in /public/images/
  imagePlaceholder: string; // CSS gradient while image loads
  wash: string;            // temperature overlay hex
  accent: string;
}

export const RITUAL_STAGES: RitualStage[] = [
  {
    id: "sauna",
    name: "Sauna",
    celsius: 85,
    duration: "10 – 20 min",
    headline: "Enter the heat.",
    body: "Dark wood. A stone heater breathing amber. The temperature climbs and your shoulders drop. Sweat opens you up before the cold takes over.",
    image: "/images/ritual-sauna.png",
    imagePlaceholder: "linear-gradient(135deg, #3a1a0a 0%, #6b2a10 100%)",
    wash: "#C9603A",
    accent: "#C2502E",
  },
  {
    id: "plunge",
    name: "Plunge",
    celsius: 4,
    duration: "1 – 3 min",
    headline: "Cold is the medicine.",
    body: "Glacial water at four degrees. Your nervous system resets in about thirty seconds. Everything after this will feel quieter.",
    image: "/images/ritual-plunge.png",
    imagePlaceholder: "linear-gradient(135deg, #0a1a24 0%, #1a4a5e 100%)",
    wash: "#9FC4CE",
    accent: "#7AAAB8",
  },
  {
    id: "lagoon",
    name: "Lagoon",
    celsius: 38,
    duration: "20 – 40 min",
    headline: "Float in the mineral water.",
    body: "Thirty-eight degrees. Geothermal. Milky and still. The sky is the Icelandic kind — low and soft. Stay until your mind goes quiet.",
    image: "/images/ritual-lagoon.png",
    imagePlaceholder: "linear-gradient(135deg, #2a1e10 0%, #8a6a3a 100%)",
    wash: "#D8B98A",
    accent: "#C9A070",
  },
  {
    id: "stillness",
    name: "Stillness",
    celsius: 0,
    duration: "As long as you like",
    headline: "Rest. Your nervous system thanks you.",
    body: "Wool. Warm tea. A low wooden lounger. Phone in the locker — that was the rule when you arrived. Silence is not empty here.",
    image: "/images/ritual-stillness.png",
    imagePlaceholder: "linear-gradient(135deg, #2b3437 0%, #46555a 100%)",
    wash: "#46555A",
    accent: "#8A9EA5",
  },
];
