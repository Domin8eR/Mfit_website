import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Who We Serve", href: "#serve" },
  { label: "How It Works", href: "#how" },
  { label: "Services", href: "#services" },
  { label: "Developer API", href: "#api" },
  { label: "Formats", href: "#formats" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-zinc-200"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" data-testid="navbar-logo" className="flex items-center gap-2 group">
          <svg width="28" height="22" viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg">
            <polygon points="15,385 185,60 280,230 210,230 185,185 90,385" fill="#004EEB" />
            <polygon points="160,385 330,60 490,385 415,385 330,215 235,385" fill="#004EEB" />
            <polygon points="330,385 415,240 500,385" fill="#09090B" />
          </svg>
          <span className="font-display font-bold text-lg tracking-tight text-ink">MFIT</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm text-zinc-600 hover:text-ink transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-sapphire transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="mailto:rahul@mfit.co.in"
          data-testid="navbar-cta-demo"
          className="hidden lg:inline-flex items-center gap-2 bg-ink text-white text-sm font-medium px-4 py-2 hover:bg-sapphire transition-colors"
        >
          Book a Demo
        </a>

        <button
          data-testid="navbar-mobile-toggle"
          onClick={() => setOpen(!open)}
          className="lg:hidden text-ink"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-zinc-200 bg-white">
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm text-zinc-700"
              >
                {l.label}
              </a>
            ))}
            <a
              href="mailto:rahul@mfit.co.in"
              data-testid="mobile-cta-demo"
              className="bg-ink text-white text-sm font-medium px-4 py-2 text-center"
            >
              Book a Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
