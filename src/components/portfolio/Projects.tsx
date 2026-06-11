import { motion } from "framer-motion";
import { ExternalLink, Github, GraduationCap, ShoppingBag } from "lucide-react";
import { Section } from "./Section";

const projects = [
  {
    title: "College Website",
    category: "Full-Stack Web Application",
    description:
      "Built and deployed a complete responsive college website independently. Designed navigation systems, department pages, and student information modules with clean UI/UX and a seamless experience.",
    features: ["Responsive Design", "Modern UI", "Multi-page Architecture", "Fully Deployed"],
    icon: GraduationCap,
    accent: "from-primary/30 to-primary-glow/10",
  },
  {
    title: "SuperMart Website",
    category: "Business Website",
    description:
      "Developed a professional website for a local supermart to showcase products and services online. Focused on a customer-friendly browsing experience and intuitive navigation.",
    features: ["Product Showcase", "Service Listing", "Customer-Oriented", "Real Client Project"],
    icon: ShoppingBag,
    accent: "from-primary-glow/30 to-primary/10",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      description="A handful of projects I've shipped end-to-end."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="glass group relative flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:shadow-glow"
          >
            <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.accent}`}>
              <div className="absolute inset-0 grid place-items-center">
                <p.icon className="h-20 w-20 text-primary/70 transition group-hover:scale-110" strokeWidth={1.2} />
              </div>
              <div className="absolute bottom-3 left-3 glass rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {p.category}
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-bold sm:text-2xl">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="rounded-full border border-border/60 bg-accent/40 px-2.5 py-1 text-[11px] text-muted-foreground"
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-2">
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-primary-glow px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                </a>
                <a
                  href="#"
                  className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition hover:text-primary"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
