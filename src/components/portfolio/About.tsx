import { Check } from "lucide-react";
import { profile } from "@/data/profile";

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 border-t hairline">
      <div className="container grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-start">
        <div>
          <p className="text-xs tracking-[0.25em] uppercase text-gold">About</p>
          <h2 className="mt-3 font-serif text-4xl md:text-6xl tracking-tight">
            Designing with <span className="text-gold italic">intention,</span> shipping with discipline.
          </h2>
          <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed">
            <p>
              I'm a graphic designer who believes good design is invisible until you take it away. I
              partner with founders, marketers and studios to build identities and campaigns that
              don't just look good — they perform.
            </p>
            <p>
              From a single logo to a full visual system, every project starts with the brand's
              voice and ends with assets that are pixel-considered, on-brief, and shipped on time.
            </p>
          </div>

          <div className="mt-10 flex items-end gap-6">
            <p className="font-serif italic text-3xl text-gold">— Sachin</p>
            <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground pb-1.5">
              Graphic Designer · Brand & Visual Specialist
            </p>
          </div>
        </div>

        <div className="rounded-3xl border hairline bg-surface/60 p-8 md:p-10">
          <h3 className="font-serif text-2xl text-foreground mb-6">What I bring to your brand</h3>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
            {profile.services.map((s) => (
              <li key={s} className="flex items-start gap-3 text-sm text-foreground/90">
                <span className="mt-0.5 h-5 w-5 rounded-full bg-gradient-gold flex items-center justify-center flex-shrink-0">
                  <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />
                </span>
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-8 border-t hairline grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-serif text-3xl text-gold">100%</p>
              <p className="text-xs text-muted-foreground mt-1">On-Time Delivery</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-gold">24h</p>
              <p className="text-xs text-muted-foreground mt-1">Avg. First Response</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-gold">∞</p>
              <p className="text-xs text-muted-foreground mt-1">Iterations Until Right</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
