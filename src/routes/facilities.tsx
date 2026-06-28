import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Feature } from "@/components/feature";
import { BedDouble, UtensilsCrossed, Sparkles, Wifi, Dumbbell, Waves } from "lucide-react";
import { spaImage } from "@/lib/hotel-data";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Facilities — Fountain Hotel" },
      {
        name: "description",
        content:
          "Explore world-class facilities at Fountain Hotel: luxury rooms, fine dining, spa, wellness, and more.",
      },
      { property: "og:title", content: "Facilities — Fountain Hotel" },
      {
        property: "og:description",
        content:
          "Explore world-class facilities at Fountain Hotel: luxury rooms, fine dining, spa, wellness, and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FacilitiesPage,
});

const facilities = [
  { icon: <BedDouble size={28} />, title: "Luxury Rooms", desc: "Spacious suites with handcrafted furnishings and panoramic views." },
  { icon: <UtensilsCrossed size={28} />, title: "Fine Dining", desc: "Michelin-inspired cuisine prepared by world-renowned chefs." },
  { icon: <Sparkles size={28} />, title: "Spa & Wellness", desc: "Restorative treatments in our award-winning sanctuary spa." },
  { icon: <Wifi size={28} />, title: "High-Speed Wi-Fi", desc: "Complimentary ultra-fast connectivity throughout the property." },
  { icon: <Dumbbell size={28} />, title: "Fitness Center", desc: "State-of-the-art equipment and personal training sessions." },
  { icon: <Waves size={28} />, title: "Infinity Pool", desc: "A stunning oceanfront pool for serene mornings and golden sunsets." },
];

function FacilitiesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-24">
        <img
          src={spaImage}
          alt="Spa and wellness sanctuary"
          width={1344}
          height={896}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy/90" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center text-white">
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-3">Why Choose Us</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl">Crafted for the Discerning Traveler</h1>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto">
            Every detail at Fountain Hotel is designed to exceed expectations, from arrival to farewell.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((f) => (
              <Feature key={f.title} icon={f.icon} title={f.title} desc={f.desc} />
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
