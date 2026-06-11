import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Prajwal G S · Crafted with care.
        </p>
        <div className="flex items-center gap-2">
          {[
            { Icon: Github, href: "https://github.com/", label: "GitHub" },
            { Icon: Linkedin, href: "https://linkedin.com/", label: "LinkedIn" },
            { Icon: Mail, href: "mailto:prajwalgsklr@gmail.com", label: "Email" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="glass grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition hover:text-primary"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="glass grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition hover:text-primary"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
