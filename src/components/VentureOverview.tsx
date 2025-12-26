"use client";

import { motion } from "framer-motion";

export function VentureOverview() {
  const ventures = [
    {
      name: "AutoCDA",
      description: "Circuit Design Automation",
        status: "SEED STAGE",
      },
      {
        name: "MITHRIL",
        description: "WhatsApp Commerce",
        status: "PRE-SEED",
      },
      {
        name: "THEMIS",
        description: "Urban Planning Intelligence",
        status: "PRE-SEED",
      },
  ];

  return (
    <section id="ventures" className="min-h-screen py-32 px-10 md:px-20 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] gap-12 md:gap-0">
        <div className="flex flex-col">
          <span className="text-[12px] md:text-[14px] font-mono tracking-widest text-text-secondary uppercase">
            Active Ventures
          </span>
        </div>

        <div className="flex flex-col gap-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[32px] md:text-[48px] font-bold leading-[1.1] max-w-[800px]"
          >
            I DON&apos;T BUILD FOR THE SAKE OF TECHNOLOGY.
            <br />
            <br />
            I BUILD BECAUSE I SEE PROBLEMS WORTH SOLVING.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ventures.map((venture, index) => (
              <motion.div
                key={venture.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="group relative bg-[#1a1a1a] p-8 aspect-square flex flex-col justify-between border border-transparent hover:border-accent/50 transition-all duration-500"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="text-[24px] font-bold group-hover:text-accent transition-colors">
                    {venture.name}
                  </h3>
                  <p className="text-text-secondary text-[16px]">
                    {venture.description}
                  </p>
                </div>
                <div className="text-[12px] font-mono tracking-widest text-accent">
                  {venture.status}
                </div>
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
