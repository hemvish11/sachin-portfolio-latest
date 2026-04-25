import { profile } from "@/data/profile";

export const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 border-t hairline">
      <div className="container">
        <p className="text-xs tracking-[0.25em] uppercase text-gold">Skills</p>
        <h2 className="mt-3 font-serif text-4xl md:text-6xl tracking-tight max-w-3xl">
          A toolkit built for <span className="text-gold italic">brand-defining</span> work
        </h2>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {profile.skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border hairline bg-surface/60 p-7 hover:border-primary/40 transition-colors"
            >
              <h3 className="font-serif text-2xl text-foreground mb-6">{group.title}</h3>
              <ul className="space-y-5">
                {group.items.map((s) => (
                  <li key={s.name}>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-foreground/90">{s.name}</span>
                      <span className="text-gold tabular-nums">{s.level}%</span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-background/80 overflow-hidden">
                      <div
                        className="h-full bg-gradient-gold rounded-full"
                        style={{ width: `${s.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
