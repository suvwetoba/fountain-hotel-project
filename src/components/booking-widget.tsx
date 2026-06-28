import { Calendar, Users, BedDouble } from "lucide-react";

export function BookingWidget() {
  return (
    <section className="relative z-20 -mt-16 px-6">
      <div className="mx-auto max-w-6xl rounded-2xl bg-white shadow-2xl border border-border p-6 md:p-8">
        <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Field label="Check-in" icon={<Calendar size={16} />}>
            <input type="date" className="w-full bg-transparent text-sm outline-none" />
          </Field>
          <Field label="Check-out" icon={<Calendar size={16} />}>
            <input type="date" className="w-full bg-transparent text-sm outline-none" />
          </Field>
          <Field label="Guests" icon={<Users size={16} />}>
            <select className="w-full bg-transparent text-sm outline-none">
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4+ Guests</option>
            </select>
          </Field>
          <Field label="Room Type" icon={<BedDouble size={16} />}>
            <select className="w-full bg-transparent text-sm outline-none">
              <option>Deluxe Room</option>
              <option>Executive Suite</option>
              <option>Presidential Suite</option>
              <option>Garden Villa</option>
            </select>
          </Field>
          <button
            type="submit"
            className="rounded-xl bg-navy px-6 py-3 text-sm font-medium text-white hover:bg-navy/90 transition shadow-md"
          >
            Search Availability
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 rounded-xl border border-border px-4 py-3 hover:border-gold transition">
      <span className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
        {icon} {label}
      </span>
      {children}
    </label>
  );
}
