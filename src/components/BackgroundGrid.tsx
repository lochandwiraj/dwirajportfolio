"use client";

import { motion } from "framer-motion";

export function BackgroundGrid() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.15]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      
      {/* Circuit board lines animation */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <motion.path
          d="M -100 100 L 100 100 L 150 150 L 400 150"
          stroke="var(--color-accent)"
          strokeWidth="0.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: [0, 1, 1, 0], 
            opacity: [0, 1, 1, 0],
            x: [0, 100, 200, 300],
            y: [0, 50, 100, 150]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        <motion.path
          d="M 1000 800 L 800 800 L 750 750 L 500 750"
          stroke="var(--color-accent-alt)"
          strokeWidth="0.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: [0, 1, 1, 0], 
            opacity: [0, 1, 1, 0],
            x: [0, -100, -200, -300],
            y: [0, -50, -100, -150]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 2 }}
        />
      </svg>
    </div>
  );
}
