"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const links = [
  { label: "Email", href: "mailto:haryonowinston@gmail.com", external: false },
  { label: "GitHub", href: "https://github.com", external: true },
  { label: "LinkedIn", href: "https://linkedin.com", external: true },
];

function Contact() {
  return (
    <section id="contact" className="w-full py-20 lg:py-28 border-t border-border">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid lg:grid-cols-[1fr_260px] gap-16 items-start"
        >
          <div className="space-y-5">
            <h2 className="text-2xl font-heading font-bold tracking-tight">
              Get in touch
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-[48ch]">
              Available for freelance projects and full-time roles. If you
              have something to build or just want to connect, my inbox
              is open.
            </p>
            <a
              href="mailto:haryonowinston@gmail.com"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-spektr-cyan-50 transition-colors duration-150"
            >
              haryonowinston@gmail.com
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-150" />
            </a>
          </div>

          <div className="text-sm">
            {links.map(({ label, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex justify-between items-center py-3 border-b border-border last:border-0 text-muted-foreground hover:text-foreground transition-colors duration-150"
              >
                {label}
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-150" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { Contact };
