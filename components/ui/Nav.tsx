"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/ritual", label: "Ritual" },
  { href: "/visit", label: "Visit" },
  { href: "/membership", label: "Membership" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-4 md:px-8 md:py-6 mix-blend-lighten"
      style={{ fontFamily: "var(--font-display)" }}
    >
      <Link
        href="/"
        className="text-xs md:text-sm tracking-[0.25em] uppercase text-[var(--color-mist)] hover:text-white transition-colors duration-300 shrink-0"
        aria-label="Stilla home"
      >
        STILLA
      </Link>

      <nav aria-label="Main navigation">
        <ul className="flex gap-4 md:gap-8" role="list">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`text-[10px] md:text-xs tracking-[0.18em] md:tracking-[0.2em] uppercase transition-colors duration-300 ${
                  pathname === href
                    ? "text-white"
                    : "text-[var(--color-stone)] hover:text-[var(--color-mist)]"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
