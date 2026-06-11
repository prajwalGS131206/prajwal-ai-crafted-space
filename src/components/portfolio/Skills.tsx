import { motion } from "framer-motion";
import {
  Code,
  FileCode,
  Palette,
  GitBranch,
  Brain,
  Layout,
  Smartphone,
  Lightbulb,
  Workflow,
  Terminal,
  Boxes,
  Sparkles,
} from "lucide-react";
import { Section } from "./Section";

const groups = [
  {
    title: "Programming",
    items: [
      { icon: Code, label: "C Programming" },
      { icon: FileCode, label: "HTML" },
      { icon: Palette, label: "CSS" },
      { icon: Boxes, label: "Data Structures & Algorithms" },
    ],
  },
  {
    title: "Development",
    items: [
      { icon: Smartphone, label: "Responsive Web Design" },
      { icon: Layout, label: "Frontend Development" },
      { icon: Lightbulb, label: "Problem Solving" },
      { icon: Palette, label: "UI/UX Fundamentals" },
    ],
  },
  {
    title: "Tools",
    items: [
      { icon: GitBranch, label: "Git" },
      { icon: Terminal, label: "VS Code" },
      { icon: Brain, label: "AI-Assisted Development" },
      { icon: Workflow, label: "Modern Dev Workflows" },
    ],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="The tools I work with"
      description="A growing toolkit, sharpened on real projects."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {groups.map((g, gi) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: gi * 0.1 }}
            className="glass group relative overflow-hidden rounded-3xl p-6 transition hover:-translate-y-1"
          >
            <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br from-primary/40 to-primary-glow/20 blur-2xl opacity-0 transition group-hover:opacity-100" />
            <div className="relative flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <h3 className="font-display text-lg font-semibold">{g.title}</h3>
            </div>
            <ul className="relative mt-5 space-y-2">
              {g.items.map((s) => (
                <li
                  key={s.label}
                  className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/40 px-3 py-2.5 text-sm transition hover:border-primary/60"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-primary-glow/10 text-primary">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <span className="truncate">{s.label}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
