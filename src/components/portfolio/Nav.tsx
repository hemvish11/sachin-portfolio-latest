import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const links = [
  { href: "#portfolio", label: "Portfolio" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-expo",
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b hairline"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-16 md:h-20 items-center justify-between gap-6">
        <a href="#top" className="font-serif text-xl md:text-2xl tracking-tight">
          <span className="text-foreground">{profile.name.split(" ")[0]}</span>{" "}
          <span className="text-gold italic">{profile.name.split(" ").slice(1).join(" ")}</span>
        </a>

        <nav className="hidden md:flex items-center gap-9 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-gold text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <span className="inline-flex items-center gap-2 rounded-full border hairline bg-surface/60 px-4 py-1.5 text-xs text-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-primary pulse-dot" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            {profile.status}
          </span>
        </div>

        <button
          className="md:hidden p-2 -mr-2 text-foreground"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile sheet */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-[max-height] duration-500 ease-expo border-b hairline bg-background/95 backdrop-blur-xl",
          open ? "max-h-80" : "max-h-0"
        )}
      >
        <div className="container py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-serif text-2xl text-foreground"
            >
              {l.label}
            </a>
          ))}
          <span className="inline-flex items-center gap-2 rounded-full border hairline bg-surface/60 px-3 py-1.5 text-xs text-foreground self-start">
            <span className="h-2 w-2 rounded-full bg-primary" /> {profile.status}
          </span>
        </div>
      </div>
    </header>
  );
};
