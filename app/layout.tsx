import type { Metadata } from "next";
import { Outfit, Lora } from "next/font/google";
import "./globals.css";
import Nav from "@/components/ui/Nav";
import LenisProvider from "./LenisProvider";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400"],
  variable: "--font-outfit",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stilla.is"),
  title: "Stilla — Geothermal Bathhouse · Reykjavík",
  description:
    "A geothermal Nordic bathhouse on the edge of Reykjavík. Heat, cold, and silence — in that order.",
  openGraph: {
    title: "Stilla",
    description: "Heat, cold, and silence — in that order.",
    images: [{ url: "/images/og-stilla.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${lora.variable}`}>
      <body>
        <LenisProvider>
          <Nav />
          <main>{children}</main>
        </LenisProvider>
      </body>
    </html>
  );
}
