"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function ProjectIndex() {
    const projects = [
      { name: "AutoCDA", description: "AI Circuit Design Automation", year: "2025", type: "VENTURE" },
      { name: "MITHRIL", description: "Multi-Agent Orchestration Platform", year: "2025", type: "VENTURE" },
      { name: "THEMIS", description: "Urban Infrastructure Intelligence", year: "2025", type: "VENTURE" },
      { name: "Subscrybe", description: "Web3 Subscription Infrastructure", year: "2024", type: "FINALIST" },
      { name: "BB84", description: "Quantum Key Distribution Protocol", year: "2024", type: "WINNER" },
      { name: "ARGUS", description: "AI Fraud Detection & Prevention", year: "2025", type: "CONCEPT" },
        { name: "LIMBO", description: "Emotional Companion", year: "2024", type: "RESEARCH" },
      { name: "MORIA", description: "Quantum ML Finance", year: "2025", type: "RESEARCH" },
    ];

  return (
    <section id="projects" className="py-32 px-10 md:px-20 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] gap-12 md:gap-0">
        <div>
          <span className="text-[12px] md:text-[14px] font-mono tracking-widest text-text-secondary uppercase">
            All Projects
          </span>
        </div>

        <div className="flex flex-col">
          {projects.map((project, index) => (
            <motion.a
              key={project.name}
              href={`#${project.name.toLowerCase().replace(/\s+/g, '-')}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group py-8 border-b border-white/10 flex items-center justify-between hover:border-white transition-colors cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
                <h3 className="text-[20px] md:text-[24px] font-bold">
                  {project.name}
                </h3>
                <span className="text-text-secondary text-[14px] md:text-[16px] font-medium opacity-50 group-hover:opacity-100 transition-opacity">
                  {project.description}
                </span>
              </div>
              
              <div className="flex items-center gap-8 md:gap-16">
                <span className="hidden md:block text-[14px] font-mono text-text-secondary">
                  {project.year}
                </span>
                <span className="text-[12px] font-mono tracking-widest text-accent whitespace-nowrap">
                  {project.type}
                </span>
                <motion.div
                  whileHover={{ x: 5, y: -5 }}
                  className="text-text-secondary group-hover:text-white transition-colors"
                >
                  <ArrowUpRight size={20} />
                </motion.div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
