import { motion } from "framer-motion";
import { Code2, Rocket, Brain } from "lucide-react";
import { Section } from "./Section";
import prajwalPhoto from "@/assets/prajwal.png.asset.json";

const stats = [
  { icon: Code2, label: "Projects Shipped", value: "2+" },
  { icon: Rocket, label: "Hackathons", value: "Multiple" },
  { icon: Brain, label: "Self-Taught", value: "100%" },
];

export function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Building things that matter">
      <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-48 sm:w-56 md:w-64"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary to-primary-glow opacity-30 blur-2xl" />
          <div className="glass relative overflow-hidden rounded-3xl p-1">
            <img
              src={prajwalPhoto.url}
              alt="Prajwal G S"
              className="aspect-[4/5] w-full rounded-[1.35rem] object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          I'm a creative and motivated{" "}
          <span className="font-semibold text-foreground">B.Tech Computer Science</span>{" "}
          student passionate about building functional and user-friendly web applications
          from scratch. Experienced in <span className="text-foreground">vibe coding</span>,
          AI-assisted development, and shipping real-world projects independently.
          Constantly exploring emerging technologies and modern software engineering
          practices.
        </motion.p>

        <div className="grid gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass flex items-center gap-4 rounded-2xl p-5"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
                <s.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-2xl font-bold">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
