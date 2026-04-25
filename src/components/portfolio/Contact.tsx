import { useState } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/profile";
import { toast } from "@/hooks/use-toast";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({ title: "Add a few more details", description: "Name, email and a short message — that's all I need." });
      return;
    }
    const subject = encodeURIComponent(`New project enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    toast({ title: "Opening your email…", description: "Your message is queued in a fresh draft." });
  };

  return (
    <section id="contact" className="py-24 md:py-32 border-t hairline">
      <div className="container">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-start">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-gold">Contact</p>
            <h2 className="mt-3 font-serif text-5xl md:text-7xl tracking-tight leading-[1.05]">
              Let's create something{" "}
              <span className="text-gold italic">iconic.</span>
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              Available for freelance commissions, brand collaborations and full-time roles.
              I usually reply within a day.
            </p>

            <ul className="mt-10 space-y-5">
              <li className="flex items-center gap-4 group">
                <span className="h-10 w-10 rounded-full border hairline flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Mail className="h-4 w-4 text-gold" />
                </span>
                <a href={`mailto:${profile.email}`} className="link-gold text-foreground">
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <span className="h-10 w-10 rounded-full border hairline flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Phone className="h-4 w-4 text-gold" />
                </span>
                <a href={`tel:${profile.phone}`} className="link-gold text-foreground">
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="h-10 w-10 rounded-full border hairline flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-gold" />
                </span>
                <span className="text-foreground">{profile.location}</span>
              </li>
            </ul>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-3xl border hairline bg-surface/60 p-7 md:p-9 space-y-5"
          >
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Your Name</label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                className="mt-2 bg-background/50 border-border h-12 rounded-xl"
              />
            </div>
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Email</label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@brand.com"
                className="mt-2 bg-background/50 border-border h-12 rounded-xl"
              />
            </div>
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Project Brief</label>
              <Textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="A few lines about what you'd like to build…"
                rows={5}
                className="mt-2 bg-background/50 border-border rounded-xl resize-none"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-gradient-gold text-primary-foreground hover:opacity-95 shadow-gold rounded-xl h-12"
            >
              Send Message <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};
