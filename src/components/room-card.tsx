import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

export function RoomCard({
  image,
  title,
  desc,
  price,
  highlights,
}: {
  image: string;
  title: string;
  desc: string;
  price: string;
  highlights: string[];
}) {
  return (
    <article className="group rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          width={1024}
          height={768}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-medium text-navy shadow-sm">
          From {price}
        </div>
      </div>
      <div className="p-6 md:p-8">
        <h3 className="font-display text-2xl text-navy">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
        <ul className="mt-5 space-y-2">
          {highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-2 text-sm text-foreground">
              <Check size={16} className="text-gold shrink-0" />
              {highlight}
            </li>
          ))}
        </ul>
        <Link
          to="/rooms"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold/80 transition-colors"
        >
          View Details <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
