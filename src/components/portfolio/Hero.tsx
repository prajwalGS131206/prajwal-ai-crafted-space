import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Particles } from "./Particles";
import { TypingText } from "./TypingText";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <Particles />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 pb-20 md:grid-cols-[1.2fr_1fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" />
            Available for internships · 2026
          </span>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
            Hi, I'm <span className="text-gradient">Prajwal G S</span>
          </h1>

          <p className="mt-5 text-lg text-muted-foreground sm:text-xl">
            <TypingText
              words={[
                "Computer Science Student",
                "Full-Stack Developer",
                "AI-Assisted Builder",
              ]}
            />
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            I build modern web applications, solve real-world problems, and leverage
            AI-assisted development to create impactful digital experiences.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.02]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:text-primary"
            >
              Contact Me
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition hover:bg-accent"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {[
              { Icon: Github, href: "https://github.com/", label: "GitHub" },
              { Icon: Linkedin, href: "https://linkedin.com/", label: "LinkedIn" },
              { Icon: Mail, href: "mailto:prajwalgsklr@gmail.com", label: "Email" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="glass grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto aspect-square w-64 sm:w-80 md:w-full md:max-w-sm"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-primary-glow blur-3xl opacity-40" />
          <div className="glass relative h-full w-full overflow-hidden rounded-[2rem] p-1">
            <div className="grid h-full w-full place-items-center rounded-[1.85rem] bg-gradient-to-br from-primary/20 via-card to-primary-glow/10">
              <div className="text-center">
                <div className="mx-auto grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-glow font-display text-5xl font-bold text-primary-foreground shadow-glow">
                  PG
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Photo Placeholder
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
