import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { galleryImages } from "@/lib/hotel-data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Fountain Hotel" },
      {
        name: "description",
        content:
          "Browse stunning images of Fountain Hotel's rooms, suites, pools, and resort grounds.",
      },
      { property: "og:title", content: "Gallery — Fountain Hotel" },
      {
        property: "og:description",
        content:
          "Browse stunning images of Fountain Hotel's rooms, suites, pools, and resort grounds.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="pt-32 pb-20 px-6 bg-navy text-white">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-3">Visual Journey</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl">Gallery</h1>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            A glimpse into the elegance, serenity, and unforgettable experiences that await.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <p className="absolute bottom-4 left-4 right-4 text-sm text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.alt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
