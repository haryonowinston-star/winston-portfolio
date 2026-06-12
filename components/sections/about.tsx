"use client";

import { motion } from "framer-motion";

const facts = [
  ["Focus", "Full-stack web"],
  ["Location", "Jakarta, Indonesia"],
  ["Status", "Open to work"],
  ["Email", "haryonowinston@gmail.com"],
];

function About() {
  return (
    <section id="about" className="w-full py-20 lg:py-28 border-t border-border">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid lg:grid-cols-[1fr_260px] gap-16 items-start"
        >
          <div className="space-y-6">
            <h2 className="text-2xl font-heading font-bold tracking-tight">
              About
            </h2>
            <div className="space-y-4 max-w-[56ch]">
              <p className="text-foreground leading-relaxed">
                I&apos;m a developer based in Jakarta, Indonesia. I build web
                applications across the full stack — from database schema to UI
                component — with a focus on performance, clarity, and craft.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I care about the details: type that reads well, interactions
                that feel considered, and code that future-me won&apos;t
                regret. I work best where engineering and design decisions
                actually meet.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Day-to-day: TypeScript, React, Next.js, Node.js, PostgreSQL.
                I reach for Tailwind for styling, Figma for design work,
                and ship via Git.
              </p>
            </div>
          </div>

          <div className="text-sm">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-6 py-3 border-b border-border last:border-0"
              >
                <span className="text-muted-foreground shrink-0">{label}</span>
                <span className="text-foreground text-right">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { About };
