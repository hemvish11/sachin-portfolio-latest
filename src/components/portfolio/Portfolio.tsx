import { useMemo, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { allWorks, categories, type Work } from "@/data/works";
import { cn } from "@/lib/utils";

const Tile = ({ work, onClick }: { work: Work; onClick: () => void }) => (
  <button
    onClick={onClick}
    className="group relative block w-full overflow-hidden rounded-2xl border hairline bg-surface text-left ease-expo transition-all duration-500 hover:-translate-y-1 hover:shadow-gold"
  >
    <div
      className="aspect-[4/5] w-full"
      style={{
        background: `linear-gradient(135deg, ${work.from}, ${work.to})`,
      }}
    >
      <img
        src={work.image}
        alt={work.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex h-full w-full flex-col justify-between bg-gradient-to-t from-background/90 via-background/20 to-background/10 p-5">
        <div className="flex items-center justify-between">
          <span
            className="text-[10px] tracking-[0.2em] uppercase"
            style={{ color: "#f8f2dd" }}
          >
            {work.category}
          </span>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: work.accent }} />
        </div>
        {/* <div>
          <p
            className="font-serif text-2xl md:text-3xl leading-tight"
            style={{ color: "#fffaf0" }}
          >
            {work.title}
          </p>
        </div> */}
      </div>
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute bottom-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
      <span className="text-xs px-3 py-1.5 rounded-full bg-primary text-primary-foreground font-medium">
        View
      </span>
    </div>
  </button>
);

export const Portfolio = () => {
  const [active, setActive] = useState<(typeof categories)[number]>("All Work");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === "All Work" ? allWorks : allWorks.filter((w) => w.category === active)),
    [active]
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { "All Work": allWorks.length };
    categories.forEach((c) => {
      if (c === "All Work") return;
      map[c] = allWorks.filter((w) => w.category === c).length;
    });
    return map;
  }, []);

  const open = openIndex !== null ? filtered[openIndex] : null;
  const goto = (delta: number) => {
    if (openIndex === null) return;
    const next = (openIndex + delta + filtered.length) % filtered.length;
    setOpenIndex(next);
  };

  return (
    <section id="portfolio" className="py-24 md:py-32">
      <div className="container">
        <p className="text-xs tracking-[0.25em] uppercase text-gold">Portfolio</p>
        <div className="mt-3 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight max-w-3xl">
            <span className="text-gold italic">{allWorks.length}+</span> works across{" "}
            <span className="text-gold italic">12</span> design categories
          </h2>
          <p className="text-sm text-muted-foreground max-w-sm">
            Click any cover to view full size. Filter by category to explore specific work.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={cn(
                "text-xs md:text-sm px-4 py-2 rounded-full border transition-all duration-300 ease-expo",
                active === c
                  ? "bg-gradient-gold text-primary-foreground border-transparent shadow-gold"
                  : "border-border bg-surface/50 text-muted-foreground hover:text-foreground hover:border-primary/40"
              )}
            >
              {c} <span className="opacity-60">({counts[c]})</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {filtered.map((w, i) => (
            <Tile key={w.id} work={w} onClick={() => setOpenIndex(i)} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={openIndex !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent className="max-w-4xl border-border bg-surface p-0 overflow-hidden">
          {open && (
            <div className="relative">
              <div
                className="aspect-[4/3] w-full overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${open.from}, ${open.to})` }}
              >
                <img src={open.image} alt={open.title} className="h-full w-full object-contain" />
              </div>
              <div className="flex items-center justify-between p-5 border-t hairline">
                <div>
                  <p className="text-sm font-medium text-foreground">{open.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {open.category} | {(openIndex ?? 0) + 1} / {filtered.length}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => goto(-1)}
                    aria-label="Previous"
                    className="h-10 w-10 rounded-full border hairline hover:bg-primary/10 hover:text-gold flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => goto(1)}
                    aria-label="Next"
                    className="h-10 w-10 rounded-full border hairline hover:bg-primary/10 hover:text-gold flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
