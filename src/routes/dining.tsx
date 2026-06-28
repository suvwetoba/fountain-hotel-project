import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Wine, ChefHat, Clock, Leaf } from "lucide-react";
import { diningImage } from "@/lib/hotel-data";

export const Route = createFileRoute("/dining")({
  head: () => ({
    meta: [
      { title: "Fine Dining — Fountain Hotel" },
      {
        name: "description",
        content:
          "Savor Michelin-inspired cuisine, world-class wines, and unforgettable dining experiences at Fountain Hotel.",
      },
      { property: "og:title", content: "Fine Dining — Fountain Hotel" },
      {
        property: "og:description",
        content:
          "Savor Michelin-inspired cuisine, world-class wines, and unforgettable dining experiences at Fountain Hotel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DiningPage,
});

const diningFeatures = [
  {
    icon: <ChefHat size={28} />,
    title: "Award-Winning Chefs",
    desc: "Michelin-starred culinary talent crafts seasonal tasting menus inspired by local and international flavors.",
  },
  {
    icon: <Wine size={28} />,
    title: "Curated Wine Cellar",
    desc: "Over 500 labels from renowned vineyards, paired expertly with every course by our in-house sommelier.",
  },
  {
    icon: <Clock size={28} />,
    title: "24-Hour In-Room Dining",
    desc: "Enjoy restaurant-quality cuisine in the comfort of your suite, any time of day or night.",
  },
  {
    icon: <Leaf size={28} />,
    title: "Farm-to-Table Philosophy",
    desc: "Fresh, sustainably sourced ingredients from local farms and our own herb garden.",
  },
];

function DiningPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-24">
        <img
          src={diningImage}
          alt="Fine dining restaurant"
          width={1344}
          height={896}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy/90" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center text-white">
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-3">Culinary Excellence</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl">Fine Dining</h1>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto">
            A symphony of flavor, ambiance, and impeccable service — every meal at Fountain Hotel is an occasion.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {diningFeatures.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-border bg-card p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="grid h-14 w-14 place-items-center rounded-full bg-gold/15 text-gold group-hover:bg-gold group-hover:text-navy transition-colors">
                  {item.icon}
                </div>
                <h3 className="mt-5 font-display text-xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
