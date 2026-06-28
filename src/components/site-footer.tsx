import { Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white px-6 py-16">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-gold text-gold font-display">F</span>
            <span className="font-display text-xl">Fountain Hotel</span>
          </div>
          <p className="mt-4 text-sm text-white/70 max-w-xs">
            Where timeless elegance meets modern comfort. A sanctuary for the world's most discerning guests.
          </p>
        </div>
        <div className="space-y-3 text-sm text-white/80">
          <h3 className="font-display text-lg text-gold mb-2">Visit Us</h3>
          <p className="flex items-center gap-2"><MapPin size={16} className="text-gold" /> 1 Fountain Avenue, Riviera</p>
          <p className="flex items-center gap-2"><Phone size={16} className="text-gold" /> +1 (800) 555-0188</p>
          <p className="flex items-center gap-2"><Mail size={16} className="text-gold" /> stay@fountainhotel.com</p>
        </div>
        <div>
          <h3 className="font-display text-lg text-gold mb-2">Newsletter</h3>
          <p className="text-sm text-white/70 mb-3">Receive exclusive offers and stories.</p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-sm text-white placeholder:text-white/50 outline-none focus:border-gold"
            />
            <button className="rounded-full bg-gold px-5 py-2 text-sm text-navy font-medium hover:brightness-110">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="mx-auto max-w-6xl mt-12 pt-6 border-t border-white/10 text-xs text-white/50 text-center">
        © {new Date().getFullYear()} Fountain Hotel. All rights reserved.
      </div>
    </footer>
  );
}
