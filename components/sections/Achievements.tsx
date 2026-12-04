"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ACHIEVEMENTS_DATA } from "@/data";
import { IosCard } from "@/components/ui/IosCard";
import { SectionOrbitalCircle } from "@/components/ui/SectionOrbitalCircle";
import { PolyHavenHeroBg } from "@/components/ui/PolyHavenHeroBg";
import { ViewportMount } from "@/components/ui/ViewportMount";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative w-full py-20 lg:py-32 border-y border-slate-200/70 dark:border-white/[0.06] overflow-x-clip"
    >
      <PolyHavenHeroBg />

      <div className="w-[90%] lg:w-[75%] mx-auto relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-20 items-start">

      {/* order-first ensures it is on top for mobile, lg:order-last moves it to the right on desktop */}
      <div className="w-full lg:w-1/3 relative lg:sticky lg:top-32 z-10 order-first lg:order-last mb-2 lg:mb-0">
        <SectionOrbitalCircle align="right" variant="orbit" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.4 }}
          className="text-left lg:text-right"
        >
          <h2 className="text-4xl select-none sm:text-5xl lg:text-[clamp(2.5rem,4vw,3.5rem)] font-heading font-black mb-3 lg:mb-4 text-white flex flex-row lg:flex-row-reverse items-center justify-start gap-1 leading-tight">
            <span>Achievements<span className="text-blue-400">.</span></span>
          </h2>
          <p className="font-mono select-none text-xs sm:text-sm uppercase tracking-widest font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            // Milestones_&_Honors
          </p>
          <p className="text-base select-none sm:text-lg lg:text-xl text-slate-300 dark:text-slate-200 font-medium leading-relaxed">
            A chronological timeline of competition victories, hackathon milestones, and continuous technical growth.
          </p>
        </motion.div>
      </div>

      <div className="w-full lg:w-2/3 flex flex-col gap-10 lg:gap-[15vh] pb-[5vh] lg:pb-[10vh] relative z-20">
        <ViewportMount fallbackHeight="640px">
          {ACHIEVEMENTS_DATA.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative lg:sticky lg:top-32 rounded-[2rem] lg:rounded-[2.5rem] z-10"
          >
            <IosCard
              tiltStrength={2.5}
              slantDirection="right"
              className="rounded-[2rem] lg:rounded-[2.5rem] p-6 sm:p-8 lg:p-10 flex flex-col justify-between group relative w-full min-h-fit lg:min-h-[540px] overflow-hidden"
            >

              <div className="flex flex-col mb-8 lg:mb-0 relative z-10">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
                  <div className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl bg-slate-100 dark:bg-[#131316] border border-slate-200 dark:border-white/[0.09] shadow-sm">
                    <span className="scale-75 sm:scale-100 flex">{item.icon}</span>
                  </div>
                  <span className="font-mono text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-100 bg-slate-100 dark:bg-[#131316] px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border border-slate-200 dark:border-white/[0.09]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl sm:text-[clamp(1.5rem,2vw,1.875rem)] font-heading font-bold mb-2 text-slate-900 dark:text-white group-hover:translate-x-1 transition-all duration-300 leading-tight">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-200 mb-5 flex items-start lg:items-center gap-2 font-medium">
                  <Sparkles className="w-4 h-4 text-blue-500 dark:text-sky-400 shrink-0 mt-0.5 lg:mt-0" />
                  {item.subtitle}
                </p>

                <ul className="space-y-2 sm:space-y-3">
                  {item.points.map((point, fIdx) => (
                    <li key={fIdx} className="flex items-start text-sm sm:text-base lg:text-lg text-slate-700 dark:text-slate-200 gap-3 font-medium bg-slate-100 dark:bg-[#131316] p-3 sm:p-4 rounded-xl lg:rounded-2xl border border-slate-200 dark:border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 mt-1.5 lg:mt-2 shrink-0 rounded-full bg-blue-500 dark:bg-sky-400" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:gap-3 pt-5 border-t border-slate-200 dark:border-white/10 mt-auto shrink-0 relative z-10">
                {item.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="font-mono text-[10px] sm:text-xs lg:text-sm font-bold px-2.5 py-1 sm:px-4 sm:py-2 bg-slate-100 dark:bg-[#131316] text-slate-700 dark:text-slate-100 rounded-lg lg:rounded-xl border border-slate-200 dark:border-white/[0.09]">
                    {tag}
                  </span>
                ))}
              </div>

            </IosCard>
          </motion.div>
        ))}
        </ViewportMount>
      </div>
      </div>
    </section>
  );
}