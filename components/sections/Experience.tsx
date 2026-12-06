"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, Variants } from "framer-motion";
import { EXPERIENCE_DATA} from "@/data";
import { IosCard } from "@/components/ui/IosCard";
import { SectionOrbitalCircle } from "@/components/ui/SectionOrbitalCircle";
import { ViewportMount } from "@/components/ui/ViewportMount";

const DOT_COLORS = [
  "bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]",
  "bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.8)]",
  "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]",
];

const TEXT_COLORS = [
  "text-purple-500 dark:text-purple-400",
  "text-sky-500 dark:text-sky-400",
  "text-emerald-500 dark:text-emerald-400",
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const springScroll = useSpring(scrollYProgress, {
    stiffness: 100, damping: 30, restDelta: 0.001
  });

  const lineHeight = useTransform(springScroll, [0, 1], ["0%", "100%"]);
  const lineColor = useTransform(
    springScroll, [0, 0.5, 1], ["#a855f7", "#0ea5e9", "#10b981"]
  );

  const slideUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="experience" className="py-20 -mb-15 lg:py-32 w-[90%] lg:w-[75%] mx-auto overflow-visible relative">
      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-12 relative items-start">
        
        <div className="w-full lg:col-span-4 h-full relative mb-10 lg:mb-0">
          <div className="sticky top-24 lg:top-32 z-10 flex flex-col items-start text-left mb-0">
            <SectionOrbitalCircle align="left" variant="bloom" />
            <h2 className="text-4xl select-none lg:text-5xl font-heading font-black text-slate-900 dark:text-white flex items-center gap-1 mb-2">
              <span>Experience<span className="text-blue-500">.</span></span>
            </h2>
            <p className="font-mono text-xs select-none lg:text-sm uppercase tracking-widest mt-2 font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
              {"// Work_History"}
            </p>
            <p className="text-slate-600 select-none dark:text-slate-300 text-sm lg:text-base mt-4 max-w-xs">
              A chronological timeline of my professional experience, internships, and technical learning.
            </p>
          </div>
        </div>

        <div className="w-full lg:col-span-7 lg:col-start-6 relative" ref={containerRef}>
          
          <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-slate-200 dark:bg-slate-800 rounded-full z-0" />

          <motion.div
            className="block absolute left-[7px] top-2 w-[2px] rounded-full origin-top z-0"
            style={{ height: lineHeight, backgroundColor: lineColor }}
          />

          <div className="flex flex-col gap-12 relative z-10 pb-8 mt-0">
            <ViewportMount fallbackHeight="520px">
              {EXPERIENCE_DATA.map((item, idx) => (
              <motion.div 
                key={idx} 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true, margin: "-100px" }} 
                variants={slideUp} 
                className="relative pl-8 lg:pl-12"
              >
                <div className={`absolute left-0 top-[26px] w-4 h-4 rounded-full ${DOT_COLORS[idx % DOT_COLORS.length]} border-2 border-white dark:border-[#0a0a0a] z-10`} />
                
                <IosCard
                  tiltStrength={2.5}
                  className="rounded-2xl lg:rounded-[1.75rem] p-5 sm:p-6 lg:p-7"
                >
                  <div className="flex items-start justify-between gap-3 relative z-10">
                    <h3 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                      {item.role}
                    </h3>
                    {"statusBadge" in item && item.statusBadge && (
                      <span className="ml-auto shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                        {item.statusBadge}
                      </span>
                    )}
                  </div>
                  <p className={`text-base lg:text-lg font-medium mt-1 mb-4 relative z-10 ${TEXT_COLORS[idx % TEXT_COLORS.length]}`}>
                    {item.company}
                  </p>
                  
                  {item.points && (
                    <div className="space-y-2 lg:space-y-3 relative z-10">
                      {item.points.map((point, i) => (
                        <p key={i} className="text-slate-600 dark:text-slate-400 text-sm lg:text-base leading-relaxed">
                          {point}
                        </p>
                      ))}
                    </div>
                  )}
                  
                </IosCard>
              </motion.div>
            ))}
            </ViewportMount>
          </div>
        </div>

      </div>
    </section>
  );
}