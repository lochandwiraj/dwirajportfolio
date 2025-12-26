"use client";

import { motion } from "framer-motion";
import { BackgroundGrid } from "./BackgroundGrid";
import { ArrowDown } from "lucide-react";

export function Hero() {
  const headline = "SOLVING PROBLEMS THAT ACTUALLY MATTER";
  const words = headline.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

    return (
      <section className="relative h-screen flex flex-col justify-center px-10 md:px-20 overflow-hidden">
        <BackgroundGrid />
        
        <div className="max-w-[1400px] w-auto mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] items-center gap-10">
          <div className="flex flex-col gap-8">
            <motion.h1
              variants={container}
              initial="hidden"
              animate="visible"
              className="text-[48px] md:text-[96px] font-bold leading-[0.9] tracking-[-0.04em] flex flex-wrap gap-x-[0.2em]"
            >
              {words.map((word, index) => (
                <motion.span key={index} variants={child} className="inline-block">
                  {word}
                </motion.span>
              ))}
            </motion.h1>
  
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-col gap-6"
            >
              <p className="text-[18px] md:text-[20px] text-text-secondary max-w-[600px] leading-relaxed">
                A problem-solver who builds products with real impact—
                from AI-powered tools to fraud prevention systems to 
                blockchain infrastructure.
              </p>
              <p className="text-[18px] md:text-[20px] text-text-secondary">
                Currently raising for ventures that matter.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-accent/20 blur-[100px] rounded-full group-hover:bg-accent/30 transition-colors" />
              <div className="relative w-72 h-72 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-3xl flex flex-col items-center justify-center gap-4 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent" />
                <span className="text-[10px] font-mono tracking-[0.4em] text-accent uppercase">Currently Raising</span>
                <span className="text-4xl font-bold tracking-tight">AutoCDA</span>
              </div>
            </div>
          </motion.div>
        </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 right-10 flex items-center gap-4 text-[12px] font-mono tracking-widest text-text-secondary"
      >
        <span>SCROLL TO EXPLORE</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown size={14} className="text-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
