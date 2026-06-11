import { motion } from "framer-motion";
import { Languages as LangIcon } from "lucide-react";
import { Section } from "./Section";

const langs = ["English", "Kannada", "Hindi"];

export function Languages() {
  return (
    <Section id="languages" eyebrow="Languages" title="Spoken languages">
      <div className="flex flex-wrap justify-center gap-3">
        {langs.map((l, i) => (
          <motion.span
            key={l}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
          >
            <LangIcon className="h-4 w-4 text-primary" /> {l}
          </motion.span>
        ))}
      </div>
    </Section>
  );
}
