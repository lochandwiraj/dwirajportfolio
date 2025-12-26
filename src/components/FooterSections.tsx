"use client";

import { motion } from "framer-motion";

export function Expertise() {
  const categories = [
    {
      title: "AUTOMATION & PRODUCTIVITY",
      items: [
        "AI-powered circuit design automation",
        "Natural language hardware generation",
        "Design tool democratization",
      ],
    },
    {
      title: "SECURITY & TRUST",
      items: [
        "Multi-channel fraud detection systems",
        "Quantum cryptography protocols",
        "Blockchain payment infrastructure",
      ],
    },
    {
      title: "INFRASTRUCTURE & INTELLIGENCE",
      items: [
        "AI-driven urban planning platforms",
        "Geospatial gap analysis at scale",
        "Smart city optimization engines",
      ],
    },
    {
      title: "EMERGING TECHNOLOGIES",
      items: [
        "Quantum-classical hybrid computing",
        "Financial prediction models",
        "Decentralized finance systems",
      ],
    },
  ];

  return (
    <section className="py-32 px-10 md:px-20 border-t border-white/5 bg-[#0d0d0d]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] gap-12 md:gap-0">
        <div>
          <span className="text-[12px] md:text-[14px] font-mono tracking-widest text-text-secondary uppercase">
            What I Do
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0d0d0d] p-8 flex flex-col gap-6 hover:bg-white/[0.02] transition-colors group"
            >
              <h4 className="text-[12px] font-mono text-text-secondary group-hover:text-accent transition-colors">
                {cat.title}
              </h4>
              <ul className="flex flex-col gap-4">
                {cat.items.map((item) => (
                  <li key={item} className="text-[14px] leading-relaxed text-text-secondary">
                    • {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-32 px-10 md:px-20 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[48px] md:text-[96px] font-bold leading-[0.9] tracking-tighter"
        >
          PRODUCT THINKER.
          <br />
          STARTUP BUILDER.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="flex flex-col gap-10 border-t border-white/10 pt-10">
            <p className="text-[20px] md:text-[24px] leading-relaxed">
              I identify market gaps, design optimal solutions, 
              and ship products that solve real problems.
            </p>
            <p className="text-[16px] text-text-secondary leading-relaxed">
              Currently exploring funding opportunities for 
              ventures in AI automation, fraud prevention, 
              and geospatial intelligence.
            </p>
          </div>

          <div className="flex flex-col gap-10 border-t border-white/10 pt-10">
            <p className="text-[16px] text-text-secondary leading-relaxed">
              I&apos;ve won hackathons (IISc × IBM Qiskit Fall Fest), 
              reached finals in blockchain competitions (Cardano), 
              qualified for national innovation challenges 
              (Smart India Hackathon Round 2), and earned 
              recognition as an IBM Qiskit Advocate.
            </p>
            <div className="flex flex-col gap-4">
              <span className="text-[12px] font-mono text-accent">CURRENT VENTURES:</span>
              <ul className="flex flex-col gap-2 text-[14px]">
                <li>• AutoCDA - AI Circuit Design</li>
                <li>• MITHRIL - WhatsApp Commerce</li>
                <li>• THEMIS - Smart City Intelligence</li>
              </ul>
            </div>
            <p className="text-[16px] text-text-secondary italic">
              Looking for: Advisors and early investors who 
              understand the value of solving hard problems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TechCarousel() {
  const techs = [
    "IBM Qiskit", "Cardano", "Claude AI", "PyTorch", "Plutus", 
    "LangGraph", "SKiDL", "TensorFlow", "OpenStreetMap", 
    "Three.js", "React", "Next.js", "Tailwind", "Flask", "Framer Motion"
  ];

  return (
    <section className="py-20 border-y border-white/5 overflow-hidden bg-white/[0.02]">
      <div className="flex items-center gap-20 mb-10 px-10 md:px-20">
        <span className="text-[12px] font-mono text-text-secondary whitespace-nowrap">
          Technologies I Build With
        </span>
        <div className="h-px bg-white/10 flex-1" />
      </div>
      
      <div className="flex overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 whitespace-nowrap"
        >
          {[...techs, ...techs].map((tech, i) => (
            <div key={i} className="flex items-center gap-4 group cursor-default">
              <span className="text-[24px] md:text-[32px] font-bold text-white/20 group-hover:text-accent transition-colors">
                {tech}
              </span>
              <div className="w-2 h-2 rounded-full bg-white/10 group-hover:bg-accent transition-colors" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Achievements() {
  const items = [
    {
      year: "2025",
      points: [
        "IBM Qiskit Advocate (ID: 116901)",
        "Smart India Hackathon 2025 (Round 2 Qualified)",
        "Invited: IBM Quantum Developers Day",
        "Invited: NASSCOM AI Confluence",
      ],
    },
    {
      year: "2024",
      points: [
        "Winner: IISc × IBM Qiskit Fall Fest",
        "Finalist: Cardano Blockchain Hackathon",
        "Participant: IISc Qiskit Fall Fest (In-person)",
      ],
    },
  ];

  return (
    <section className="py-32 px-10 md:px-20 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] gap-12 md:gap-0">
        <div>
          <span className="text-[12px] md:text-[14px] font-mono tracking-widest text-text-secondary uppercase">
            Recognition
          </span>
        </div>

        <div className="flex flex-col gap-20">
          {items.map((item, i) => (
            <div key={item.year} className="flex flex-col gap-8">
              <h3 className="text-[48px] font-bold text-white/10">{item.year}</h3>
              <div className="flex flex-col gap-4 border-l border-white/10 pl-8">
                {item.points.map((point) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 text-[18px] group"
                  >
                    <div className="w-2 h-px bg-white/30 group-hover:w-4 group-hover:bg-accent transition-all" />
                    <span className="group-hover:text-accent transition-colors">{point}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section className="py-60 px-10 md:px-20 border-t border-white/5 bg-background">
      <div className="max-w-[900px] mx-auto flex flex-col gap-12 text-center items-center">
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-[24px] md:text-[42px] leading-tight text-balance"
        >
          &ldquo;I build products that solve real problems at scale—
          from helping engineers design circuits in seconds, 
          to preventing fraud before it costs millions, 
          to making urban planning data-driven and intelligent.&rdquo;
        </motion.blockquote>
        <div className="flex flex-col gap-2">
          <div className="h-px w-20 bg-accent mx-auto" />
          <p className="text-[14px] font-mono tracking-widest text-text-secondary uppercase">
            The goal isn&apos;t complexity. It&apos;s impact and scale.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="min-h-screen py-32 px-10 md:px-20 border-t border-white/5 flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.05] -z-10" />
      
      <div className="max-w-[1400px] w-full flex flex-col gap-16 items-center text-center">
        <span className="text-[14px] font-mono tracking-[0.5em] text-accent uppercase">
          We&apos;d love to hear from you!
        </span>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-[56px] md:text-[120px] font-bold leading-[0.8] tracking-tighter"
        >
          LET&apos;S BUILD
          <br />
          SOMETHING
          <br />
          REAL
        </motion.h2>

        <div className="flex flex-col gap-8 max-w-[600px]">
          <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed">
            Currently exploring: Circuit design automation, 
            fraud prevention systems, and geospatial intelligence.
          </p>
          <p className="text-text-secondary text-[16px] md:text-[18px] leading-relaxed">
            Open to: Co-founder conversations, early-stage 
            investments, and partnerships with teams solving 
            hard problems.
          </p>
        </div>

        <motion.a
          href="mailto:dwiraj06@gmail.com"
          whileHover={{ scale: 1.02 }}
          className="group relative px-12 py-6 bg-white rounded-full flex items-center gap-6 mt-10 hover:shadow-[0_0_50px_-10px_rgba(0,255,136,0.5)] transition-all"
        >
          <span className="text-black font-bold text-[18px] md:text-[24px]">
            dwiraj06@gmail.com
          </span>
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white group-hover:rotate-45 transition-transform">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </div>
        </motion.a>

        <div className="flex gap-12 mt-20">
          <a href="https://www.linkedin.com/in/dwiraj-s-29b276387/" target="_blank" rel="noopener noreferrer" className="text-[12px] font-mono tracking-widest hover:text-accent transition-colors flex items-center gap-2">
            LINKEDIN ↗
          </a>
          <a href="https://github.com/dwiraj6" target="_blank" rel="noopener noreferrer" className="text-[12px] font-mono tracking-widest hover:text-accent transition-colors flex items-center gap-2">
            GITHUB ↗
          </a>
          <a href="https://www.kaggle.com/dwirajs" target="_blank" rel="noopener noreferrer" className="text-[12px] font-mono tracking-widest hover:text-accent transition-colors flex items-center gap-2">
            KAGGLE ↗
          </a>
        </div>
      </div>

        <footer className="absolute bottom-10 w-full flex justify-between px-10 md:px-20 text-[10px] font-mono text-text-secondary">
          <div className="flex gap-6">
            <span>VENTURES</span>
            <span>PROJECTS</span>
            <span>ABOUT</span>
            <span>CONTACT</span>
          </div>
          <span>DWIRAJ S © 2025</span>
        </footer>
    </section>
  );
}
