import { profile } from "@/data/profile";

const socials: Array<[keyof typeof profile.socials, string]> = [
  ["linkedin", "LinkedIn"],
  ["instagram", "Instagram"],
  // ["behance", "Behance"],
  // ["dribbble", "Dribbble"],
];

export const Footer = () => {
  return (
    <footer className="border-t hairline py-12">
      <div className="container flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
        <div>
          <p className="font-serif text-xl">
            <span className="text-foreground">{profile.name.split(" ")[0]}</span>{" "}
            <span className="text-gold italic">{profile.name.split(" ").slice(1).join(" ")}</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            © {new Date().getFullYear()} {profile.name}. Designed & built with care.
          </p>
        </div>

        <div className="flex items-center gap-5 text-sm">
          {socials.map(([key, label]) => (
            <a
              key={key}
              href={profile.socials[key]}
              target="_blank"
              rel="noreferrer"
              className="link-gold text-muted-foreground hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
