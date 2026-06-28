export function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="group rounded-2xl border border-border bg-card p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-gold/15 text-gold group-hover:bg-gold group-hover:text-navy transition-colors">
        {icon}
      </div>
      <h3 className="mt-5 font-display text-xl text-navy">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}
