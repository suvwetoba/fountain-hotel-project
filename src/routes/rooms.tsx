import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookingWidget } from "@/components/booking-widget";
import { RoomCard } from "@/components/room-card";
import { rooms } from "@/lib/hotel-data";

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: "Rooms & Suites — Fountain Hotel" },
      {
        name: "description",
        content:
          "Discover Fountain Hotel's luxury rooms and suites, from Deluxe King Rooms to the Presidential Suite.",
      },
      { property: "og:title", content: "Rooms & Suites — Fountain Hotel" },
      {
        property: "og:description",
        content:
          "Discover Fountain Hotel's luxury rooms and suites, from Deluxe King Rooms to the Presidential Suite.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="pt-32 pb-12 px-6 bg-navy">
        <div className="mx-auto max-w-6xl text-center text-white">
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-3">Accommodations</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl">Our Rooms & Suites</h1>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            From intimate deluxe rooms to expansive villas, each space is designed for rest, romance, and remarkable views.
          </p>
        </div>
      </section>

      <div className="relative z-20 -mt-8 px-6">
        <BookingWidget />
      </div>

      <section className="px-6 py-24 md:py-32 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rooms.map((room) => (
              <RoomCard key={room.id} {...room} />
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
