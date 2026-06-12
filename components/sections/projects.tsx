"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Trade Dashboard",
    description:
      "Real-time trading interface for SMBs. WebSocket price feeds, order management, and a data-dense layout that doesn't sacrifice clarity.",
    tags: ["Next.js", "TypeScript", "WebSocket"],
    year: "2024",
    href: "#",
  },
  {
    title: "Analytics Platform",
    description:
      "Custom BI dashboard with filterable charts, cohort analysis, and CSV export. A D3.js visualisation layer on top of a Node/Postgres backend.",
    tags: ["React", "D3.js", "Node.js", "PostgreSQL"],
    year: "2024",
    href: "#",
  },
  {
    title: "Component Library",
    description:
      "An opinionated component system on Radix UI primitives — 40+ components, full keyboard nav, dark mode, and Storybook docs.",
    tags: ["Radix UI", "Tailwind", "Storybook"],
    year: "2023",
    href: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="w-full py-20 lg:py-28 border-t border-border">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-10"
        >
          <h2 className="text-2xl font-heading font-bold tracking-tight">
            Work
          </h2>

          <div>
            {projects.map((project, i) => (
              <motion.a
                key={project.title}
                href={project.href}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="group flex gap-5 py-7 border-b border-border first:border-t -mx-3 px-3 rounded-lg hover:bg-zinc-50 transition-colors duration-150 cursor-pointer"
              >
                <span className="text-xs tabular-nums text-muted-foreground mt-1.5 w-5 shrink-0 select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-heading font-semibold text-lg tracking-tight group-hover:text-spektr-cyan-50 transition-colors duration-150">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-3 shrink-0 pt-0.5">
                      <span className="text-xs text-muted-foreground tabular-nums hidden sm:block">
                        {project.year}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-300 group-hover:text-spektr-cyan-50 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-150" />
                    </div>
                  </div>

                  <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed max-w-prose">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs text-zinc-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { Projects };
