import Link from "next/link";
import BreathingRing from "./BreathingRing";

export default function Footer() {
  return (
    <footer
      className="relative border-t border-white/10 px-6 md:px-12 pt-16 pb-12 flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-between"
      style={{ fontFamily: "var(--font-display)", backgroundColor: "var(--color-basalt)" }}
    >
      {/* Address — centred on mobile, left on desktop */}
      <div className="text-center md:text-left text-[var(--color-stone)] text-xs tracking-[0.2em] uppercase space-y-2">
        <p>Bæjarháls 1, 110 Reykjavík</p>
        <p>Open daily 08:00 – 22:00</p>
        <p>
          <a href="mailto:hello@stilla.is" className="hover:text-[var(--color-mist)] transition-colors">
            hello@stilla.is
          </a>
        </p>
      </div>

      {/* Brand centre */}
      <div className="flex flex-col items-center gap-3 text-[var(--color-stone)]">
        <BreathingRing size={64} />
        <span className="text-xs tracking-[0.2em] uppercase">Stilla</span>
      </div>

      {/* Nav links — centred on mobile, right-aligned on desktop */}
      <nav aria-label="Footer navigation">
        <ul className="flex flex-col items-center md:items-end gap-3 text-xs tracking-[0.15em] uppercase text-[var(--color-stone)]" role="list">
          {[
            { href: "/ritual", label: "Ritual" },
            { href: "/visit", label: "Visit" },
            { href: "/membership", label: "Membership" },
          ].map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="hover:text-[var(--color-mist)] transition-colors">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Copyright — sits below everything */}
      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] tracking-widest uppercase text-white/20 whitespace-nowrap">
        © {new Date().getFullYear()} Stilla · Reykjavík
      </p>
    </footer>
  );
}
