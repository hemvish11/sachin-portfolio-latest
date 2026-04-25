import { profile } from "@/data/profile";

export const BrandsMarquee = () => {
  const items = [...profile.brands, ...profile.brands];
  return (
    <section className="py-12 md:py-16 border-y hairline bg-background/40">
      <p className="container text-[10px] tracking-[0.25em] uppercase text-muted-foreground mb-6 text-center">
        Trusted by brands & studios
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-14 px-6">
          {items.map((b, i) => (
            <span
              key={i}
              className="font-serif italic text-2xl md:text-3xl text-foreground/40 hover:text-gold transition-colors whitespace-nowrap"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
