import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Fountain Hotel" },
      {
        name: "description",
        content:
          "Get in touch with Fountain Hotel for reservations, inquiries, and special requests.",
      },
      { property: "og:title", content: "Contact — Fountain Hotel" },
      {
        property: "og:description",
        content:
          "Get in touch with Fountain Hotel for reservations, inquiries, and special requests.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="pt-32 pb-20 px-6 bg-navy text-white">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-3">Get in Touch</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl">Contact Us</h1>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            Our concierge team is available around the clock to assist with reservations, special requests, and travel planning.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-display text-xl text-navy">Address</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  1 Fountain Avenue, Riviera, CA 90210
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="font-display text-xl text-navy">Phone</h3>
                <p className="mt-1 text-sm text-muted-foreground">+1 (800) 555-0188</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="font-display text-xl text-navy">Email</h3>
                <p className="mt-1 text-sm text-muted-foreground">stay@fountainhotel.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                <Clock size={20} />
              </div>
              <div>
                <h3 className="font-display text-xl text-navy">Concierge Hours</h3>
                <p className="mt-1 text-sm text-muted-foreground">24 hours a day, 7 days a week</p>
              </div>
            </div>
          </div>

          <form className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h3 className="font-display text-2xl text-navy mb-6">Send an Inquiry</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">First Name</span>
                  <input type="text" className="rounded-xl border border-border px-4 py-2.5 text-sm outline-none focus:border-gold" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">Last Name</span>
                  <input type="text" className="rounded-xl border border-border px-4 py-2.5 text-sm outline-none focus:border-gold" />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Email</span>
                <input type="email" className="rounded-xl border border-border px-4 py-2.5 text-sm outline-none focus:border-gold" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Message</span>
                <textarea rows={4} className="rounded-xl border border-border px-4 py-2.5 text-sm outline-none focus:border-gold resize-none" />
              </label>
              <button
                type="submit"
                className="w-full rounded-xl bg-navy px-6 py-3 text-sm font-medium text-white hover:bg-navy/90 transition shadow-md"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
