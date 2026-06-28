import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Rooms", to: "/rooms" },
  { label: "Dining", to: "/dining" },
  { label: "Facilities", to: "/facilities" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-md bg-navy/70 border-b border-white/10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold text-gold font-display text-lg">
            F
          </span>
          <span className="font-display text-xl tracking-wide">Fountain Hotel</span>
        </Link>
        <ul className="hidden lg:flex items-center gap-8 text-sm text-white/80">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                activeProps={{ className: "text-gold" }}
                className="hover:text-gold transition-colors duration-200"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/rooms"
          className="hidden lg:inline-flex items-center rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-navy shadow-md hover:shadow-lg hover:brightness-110 transition"
        >
          Book Now
        </Link>
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-white"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <div className="lg:hidden bg-navy/95 border-t border-white/10 px-6 py-4">
          <ul className="flex flex-col gap-4 text-white/90">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block py-1 hover:text-gold"
                  activeProps={{ className: "text-gold" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/rooms"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex w-full justify-center rounded-full bg-gold px-5 py-2.5 text-navy font-medium"
              >
                Book Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
