"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Globe,
  Layout,
  Server,
  Wrench,
  Layers,
  GitBranch,
  Terminal,
  Figma,
  Zap,
  Box,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", icon: Globe },
      { name: "TypeScript", icon: Code2 },
      { name: "Tailwind CSS", icon: Layout },
      { name: "Framer Motion", icon: Zap },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: Server },
      { name: "PostgreSQL", icon: Database },
      { name: "REST / GraphQL", icon: Layers },
      { name: "Docker", icon: Box },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git / GitHub", icon: GitBranch },
      { name: "VS Code", icon: Terminal },
      { name: "Figma", icon: Figma },
      { name: "shadcn/ui", icon: Wrench },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="w-full py-20 lg:py-32">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-12"
        >
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Stack
            </p>
            <h2 className="text-4xl md:text-5xl font-heading font-semibold tracking-tighter">
              Skills &amp; <span className="text-spektr-cyan-50">Tools</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category, ci) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.1, duration: 0.5 }}
                className="flex flex-col gap-4"
              >
                <h3 className="font-heading font-semibold text-xs uppercase tracking-widest text-muted-foreground border-b border-border pb-3">
                  {category.title}
                </h3>
                <div className="flex flex-col gap-2">
                  {category.skills.map((skill, si) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: ci * 0.1 + si * 0.05,
                        duration: 0.4,
                      }}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors duration-200 cursor-default"
                    >
                      <skill.icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-sm">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { Skills };
