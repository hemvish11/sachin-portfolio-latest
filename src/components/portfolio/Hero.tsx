import { ArrowDown, Download, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { ProfileCard } from "./ProfileCard";

export const Hero = () => {
  return (
    <section id="top" className="relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden">
      {/* Decorative backdrop */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 h-[600px] bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.15),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.04)_1px,transparent_1px)] bg-[size:60px_60px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <div className="container relative grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <div className="reveal">
          <p className="text-xs tracking-[0.25em] text-gold mb-6 uppercase">
            {profile.eyebrow}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[1.02] tracking-tight">
            {profile.headlineLead}{" "}
            <span className="text-gold italic font-semibold">
              {profile.headlineEm}
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            {profile.bio}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-gradient-gold text-primary-foreground hover:opacity-95 shadow-gold rounded-full px-7 h-12">
              <a href="#portfolio">
                View Portfolio <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-6 h-12 border-primary/40 text-foreground hover:bg-primary/10 hover:text-foreground">
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                <Download className="mr-2 h-4 w-4" /> Download Resume
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full px-6 h-12 text-foreground hover:bg-surface">
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> {profile.phone}</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> {profile.email}</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> {profile.location}</li>
          </ul>
        </div>

        <div className="reveal" style={{ animationDelay: "120ms" }}>
          <ProfileCard />
        </div>
      </div>
    </section>
  );
};
