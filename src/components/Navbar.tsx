"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Navbar() {
  const links = [
    { name: "VENTURES", href: "#ventures" },
    { name: "PROJECTS", href: "#projects" },
    { name: "ABOUT", href: "#about" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full h-20 z-50 px-10 md:px-20 flex items-center justify-between border-b border-white/5 backdrop-blur-sm bg-background/50">
      <div className="flex gap-10">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-[11px] md:text-[13px] font-mono tracking-[0.2em] text-text-secondary hover:text-white transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-[11px] font-mono tracking-widest text-text-secondary uppercase">
            Currently Raising: <span className="text-white">AutoCDA</span>
          </span>
        </div>
      </div>
    </nav>
  );
}
