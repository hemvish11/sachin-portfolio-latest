import { profile } from "@/data/profile";

export const ProfileCard = () => {
  return (
    <div className="relative">
      <div className="absolute -inset-px rounded-3xl bg-gradient-gold opacity-40 blur-xl" />
      <div className="relative rounded-3xl border hairline bg-surface/80 backdrop-blur-xl shadow-card p-7 md:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl md:text-3xl text-foreground">{profile.name}</h3>
            <p className="text-sm text-gold mt-1">{profile.role}</p>
          </div>
          <div className="h-12 w-12 rounded-full bg-gradient-gold flex items-center justify-center font-serif text-xl text-primary-foreground shadow-gold">
            {profile.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {profile.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border hairline bg-background/50 p-4"
            >
              <p className="font-serif text-3xl text-gold leading-none">{s.value}</p>
              <p className="mt-2 text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
            Tools of the Craft
          </p>
          <div className="flex flex-wrap gap-1.5">
            {profile.tools.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1.5 rounded-full bg-background/60 border hairline text-foreground/90"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
