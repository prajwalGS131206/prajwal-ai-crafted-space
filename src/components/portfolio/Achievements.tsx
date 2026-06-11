import { motion } from "framer-motion";
import { Trophy, Rocket, Brain, Sparkles, Compass } from "lucide-react";
import { Section } from "./Section";

const items = [
  { icon: Trophy, text: "Participated in multiple college hackathons." },
  { icon: Rocket, text: "Built real-world projects independently." },
  { icon: Brain, text: "Strong self-learning and problem-solving mindset." },
  { icon: Sparkles, text: "Exploring AI-assisted software engineering workflows." },
  { icon: Compass, text: "Passionate about emerging technologies and innovation." },
];

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements" title="Milestones & mindset">
      <ul className="mx-auto grid max-w-3xl gap-3">
        {items.map((it, i) => (
          <motion.li
            key={it.text}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass flex items-center gap-4 rounded-2xl p-4"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/30 to-primary-glow/10 text-primary">
              <it.icon className="h-4 w-4" />
            </span>
            <span className="text-sm sm:text-base">{it.text}</span>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
