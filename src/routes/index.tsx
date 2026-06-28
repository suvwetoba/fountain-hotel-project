import { createFileRoute } from "@tanstack/react-router";
import { Star, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookingWidget } from "@/components/booking-widget";
import { heroImage } from "@/lib/hotel-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fountain Hotel — Experience Luxury and Comfort" },
      {
        name: "description",
        content:
          "Fountain Hotel offers elegant rooms, fine dining, and a tranquil spa. Book your unforgettable five-star stay.",
      },
      { property: "og:title", content: "Fountain Hotel — Five-Star Luxury Stay" },
      {
        property: "og:description",
        content:
          "Elegant rooms, exceptional service, and unforgettable memories await you at Fountain Hotel.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Fountain Hotel — Five-Star Luxury Stay" },
      {
        name: "twitter:description",
        content:
          "Elegant rooms, exceptional service, and unforgettable memories await you at Fountain Hotel.",
      },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src={heroImage}
          alt="Luxury hotel pool at sunset"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/50 to-navy/90" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white pt-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs tracking-wider uppercase text-gold backdrop-blur">
            <span className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            Rated Luxury Hotel
          </div>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] font-medium">
            Experience Luxury and <span className="text-gold italic">Comfort</span> Like Never Before
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-white/80 font-light">
            Elegant rooms, exceptional service, and unforgettable memories await you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/rooms"
              className="rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-navy shadow-lg hover:brightness-110 hover:shadow-xl transition"
            >
              Book Now
            </a>
            <a
              href="/rooms"
              className="rounded-full border border-white/40 bg-white/5 px-8 py-3.5 text-sm font-medium text-white backdrop-blur hover:bg-white/10 transition"
            >
              Explore Rooms
            </a>
          </div>
        </div>
        <a
          href="#booking"
          aria-label="Scroll down"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/80 animate-scroll-indicator"
        >
          <ChevronDown size={32} />
        </a>
      </section>

      <div id="booking">
        <BookingWidget />
      </div>

      <SiteFooter />
    </div>
  );
}
