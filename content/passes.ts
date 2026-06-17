export interface Pass {
  id: string;
  name: string;
  priceISK: number;
  featured?: boolean;
  tagline: string;
  includes: string[];
}

export const PASSES: Pass[] = [
  {
    id: "single",
    name: "Single Ritual",
    priceISK: 8900,
    tagline: "One full circuit. Whenever you need it.",
    includes: [
      "Full ritual access",
      "Towel and robe",
      "One herbal tea",
      "Silence zone",
    ],
  },
  {
    id: "sunday",
    name: "Sunday Member",
    priceISK: 19900,
    featured: true,
    tagline: "One Sunday every week. The same quiet hour. The same ritual.",
    includes: [
      "Unlimited Sunday entry",
      "Priority booking",
      "Towel and robe always included",
      "Complimentary tea",
      "Member-only early access",
      "Free guest pass monthly",
    ],
  },
  {
    id: "twilight",
    name: "Twilight Pair",
    priceISK: 15900,
    tagline: "Two people. After six in the evening.",
    includes: [
      "Two full ritual entries",
      "Towels and robes",
      "Two herbal teas",
      "Late access until 22:00",
    ],
  },
];
