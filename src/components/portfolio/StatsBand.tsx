import { profile } from "@/data/profile";

export const StatsBand = () => {
  return (
    <section className="relative py-16 md:py-20 bg-gradient-gold text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(circle_at_20%_20%,#000_2px,transparent_2px)] bg-[size:24px_24px]" />
      <div className="container relative grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {profile.bandStats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <p className="font-serif text-5xl md:text-6xl leading-none">{s.value}</p>
            <p className="mt-3 text-sm md:text-base opacity-80">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
