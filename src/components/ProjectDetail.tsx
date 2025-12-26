"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ProjectDetailProps {
  id: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  market?: string;
  status: string;
  techStack: string[];
  tags: string[];
  visual: ReactNode;
  isFlipped?: boolean;
  githubUrl?: string;
  recognition?: string;
  achievements?: string[];
  layout?: "split" | "centered" | "asymmetric";
}

export function ProjectDetail({
  id,
  title,
  tagline,
  problem,
  solution,
  market,
  status,
  techStack,
  tags,
  visual,
  isFlipped = false,
  githubUrl,
  recognition,
  achievements,
  layout = "split",
}: ProjectDetailProps) {
  if (layout === "centered") {
    return (
      <section id={id} className="min-h-screen py-32 px-10 md:px-20 border-t border-white/5 flex flex-col items-center">
        <div className="max-w-[1200px] w-full flex flex-col gap-16">
          <div className="w-full aspect-video md:aspect-[21/9] bg-[#1a1a1a] rounded-sm overflow-hidden border border-white/5 relative">
            {visual}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <h2 className="text-[32px] md:text-[48px] font-bold">{title}</h2>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-mono border border-white/20 px-2 py-0.5 rounded-sm text-text-secondary">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {recognition && <p className="text-accent text-[14px] font-mono tracking-wider">{recognition}</p>}
                <p className="text-[20px] md:text-[24px] text-text-secondary leading-relaxed">{tagline}</p>
              </div>

              <div className="h-px bg-white/10 w-full" />

              <div className="grid grid-cols-2 gap-12">
                <div className="flex flex-col gap-4">
                  <h4 className="text-[12px] font-mono text-text-secondary uppercase tracking-widest">The Problem</h4>
                  <p className="text-[16px] leading-relaxed text-text-secondary">{problem}</p>
                </div>
                <div className="flex flex-col gap-4">
                  <h4 className="text-[12px] font-mono text-text-secondary uppercase tracking-widest">The Solution</h4>
                  <p className="text-[16px] leading-relaxed text-text-secondary">{solution}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-12">
              <div className="grid grid-cols-2 gap-12">
                {market && (
                  <div className="flex flex-col gap-4">
                    <h4 className="text-[12px] font-mono text-text-secondary uppercase tracking-widest">Market</h4>
                    <p className="text-[16px] leading-relaxed text-text-secondary whitespace-pre-line">{market}</p>
                  </div>
                )}
                <div className="flex flex-col gap-4">
                  <h4 className="text-[12px] font-mono text-text-secondary uppercase tracking-widest">Status</h4>
                  <p className="text-[16px] leading-relaxed text-text-secondary whitespace-pre-line">{status}</p>
                </div>
              </div>

              <div className="h-px bg-white/10 w-full" />

              <div className="flex flex-col gap-4">
                <h4 className="text-[12px] font-mono text-text-secondary uppercase tracking-widest">Tech Stack</h4>
                <p className="text-[16px] font-mono text-text-secondary">{techStack.join(" • ")}</p>
              </div>

              {githubUrl && (
                <a
                  href={githubUrl}
                  className="w-fit px-8 py-3 bg-white text-black text-[12px] font-bold uppercase tracking-widest hover:bg-accent transition-colors mt-4"
                >
                  View Github →
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="min-h-screen py-32 px-10 md:px-20 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[45%_55%] gap-20 items-center">
        {/* Visual area - changes order based on isFlipped */}
        <div className={`${isFlipped ? "md:order-2" : "md:order-1"} aspect-square bg-[#1a1a1a] rounded-sm overflow-hidden border border-white/5 relative`}>
          {visual}
          <div className="absolute top-6 right-6 flex flex-col gap-2 items-end">
            {tags.map((tag) => (
              <span key={tag} className="text-[10px] font-mono bg-background/80 backdrop-blur-sm border border-white/10 px-3 py-1 text-accent whitespace-nowrap">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content area */}
        <div className={`${isFlipped ? "md:order-1" : "md:order-2"} flex flex-col gap-10`}>
          <div className="flex flex-col gap-4">
            <h2 className="text-[48px] md:text-[64px] font-bold">{title}</h2>
            {recognition && <p className="text-accent text-[14px] font-mono tracking-wider">{recognition}</p>}
            <p className="text-[20px] md:text-[24px] text-text-secondary leading-relaxed">{tagline}</p>
          </div>

          <div className="h-px bg-white/10 w-full" />

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="text-[12px] font-mono text-text-secondary uppercase tracking-widest">The Problem</h4>
              <p className="text-[16px] leading-relaxed text-text-secondary">{problem}</p>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-[12px] font-mono text-text-secondary uppercase tracking-widest">The Solution</h4>
              <p className="text-[16px] leading-relaxed text-text-secondary">{solution}</p>
            </div>
            {market && (
              <div className="flex flex-col gap-4">
                <h4 className="text-[12px] font-mono text-text-secondary uppercase tracking-widest">Market Opportunity</h4>
                <p className="text-[16px] leading-relaxed text-text-secondary whitespace-pre-line">{market}</p>
              </div>
            )}
            <div className="flex flex-col gap-4">
              <h4 className="text-[12px] font-mono text-text-secondary uppercase tracking-widest">Status</h4>
              <p className="text-[16px] leading-relaxed text-text-secondary whitespace-pre-line">{status}</p>
            </div>
          </div>

          <div className="h-px bg-white/10 w-full" />

          <div className="flex flex-col gap-4">
            <h4 className="text-[12px] font-mono text-text-secondary uppercase tracking-widest">Tech Stack (High-level)</h4>
            <p className="text-[16px] font-mono text-text-secondary">{techStack.join(" • ")}</p>
          </div>

          {githubUrl ? (
            <a
              href={githubUrl}
              className="w-fit px-8 py-3 bg-white text-black text-[12px] font-bold uppercase tracking-widest hover:bg-accent transition-colors"
            >
              View Github →
            </a>
          ) : (
            <div className="w-fit px-8 py-3 bg-white/10 text-text-secondary text-[12px] font-bold uppercase tracking-widest cursor-not-allowed">
              Coming Soon
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
