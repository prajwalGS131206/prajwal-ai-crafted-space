import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic journey">
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent sm:left-1/2" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative grid sm:grid-cols-2"
        >
          <div className="hidden sm:block" />
          <div className="relative pl-12 sm:pl-10">
            <span className="absolute left-2 top-3 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-glow shadow-glow sm:left-[-13px]">
              <GraduationCap className="h-3.5 w-3.5 text-primary-foreground" />
            </span>
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 text-xs text-primary">
                <Calendar className="h-3.5 w-3.5" />
                2024 — 2028
              </div>
              <h3 className="mt-2 font-display text-xl font-bold">Dayananda Sagar University</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Bachelor of Technology · Computer Science
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> Bengaluru, Karnataka
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
