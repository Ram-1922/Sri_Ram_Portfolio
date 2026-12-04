"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data";
import { ExternalLink, Server, GitBranch } from "lucide-react";
import { IosCard } from "@/components/ui/IosCard";
import { SectionOrbitalCircle } from "@/components/ui/SectionOrbitalCircle";
import { PolyHavenHeroBg } from "@/components/ui/PolyHavenHeroBg";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full py-20 select-none lg:py-32 border-y border-slate-200/70 dark:border-white/[0.06] overflow-x-clip"
    >
      <PolyHavenHeroBg />

      <div className="w-[90%] lg:w-[75%] mx-auto relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-20 items-start">

      <div className="w-full lg:w-1/3 relative lg:sticky lg:top-32 z-10 text-left mb-4 lg:mb-0">
        <SectionOrbitalCircle align="left" variant="radar" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.4 }}
        >
          <h2 className="text-4xl sm:text-4xl lg:text-6xl font-heading font-black mb-2 text-white leading-tight">
            Featured Work<span className="text-blue-400">.</span>
          </h2>
          <p className="font-mono text-xs lg:text-sm uppercase tracking-widest font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            // Selected_Builds
          </p>
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 dark:text-slate-200 font-medium leading-relaxed">
            Selected projects demonstrating AI integration, intelligent state management, and full-stack architecture.
          </p>
        </motion.div>
      </div>

      <div className="w-full lg:w-2/3 flex flex-col gap-10 lg:gap-[15vh] pb-[5vh] lg:pb-[10vh] relative z-20">
        {PORTFOLIO_DATA.projects.map((project, idx) => {
          // Check if the project has a valid live link
          const isLiveAvailable = project.live && project.live !== "#" && project.live !== "";

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative lg:sticky lg:top-32 rounded-[2rem] lg:rounded-[2.5rem] z-10"
            >
              <IosCard
                tiltStrength={2.2}
                className="rounded-[2rem] lg:rounded-[2.5rem] p-6 sm:p-8 lg:p-10 flex flex-col justify-between group relative w-full min-h-fit lg:min-h-[560px] overflow-hidden"
              >

                <div className="flex flex-col mb-8 lg:mb-0 relative z-10">
                  <h3 className="text-2xl select-text sm:text-3xl lg:text-4xl font-heading font-bold mb-3 text-slate-900 dark:text-white group-hover:translate-x-1 transition-all duration-300 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm select-text sm:text-base lg:text-lg text-slate-600 dark:text-gray-300 mb-5 leading-relaxed max-w-3xl font-medium">
                    {project.description}
                  </p>

                  <ul className="grid select-text grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-3">
                    {project.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start lg:items-center text-xs sm:text-sm lg:text-base text-slate-700 dark:text-slate-200 gap-3 font-medium bg-slate-100 dark:bg-[#131316] p-3 rounded-xl lg:rounded-2xl border border-slate-200 dark:border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-300 group-hover:border-slate-300 dark:group-hover:border-blue-400/30">
                        <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 mt-1.5 lg:mt-0 shrink-0 rounded-full bg-blue-500 dark:bg-sky-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-5 pt-5 border-t border-slate-200 dark:border-white/10 mt-auto shrink-0 w-full relative z-10">
                  <div className="flex flex-wrap gap-2 lg:gap-3">
                    {project.stack.map((tech, tIdx) => (
                      <span key={tIdx} className="font-mono text-[10px] sm:text-xs lg:text-sm font-medium px-2.5 py-1 sm:px-3 sm:py-1.5 lg:px-4 lg:py-2 bg-slate-100 dark:bg-[#131316] text-slate-700 dark:text-slate-200 rounded-lg lg:rounded-xl border border-slate-200 dark:border-white/[0.09] whitespace-nowrap">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-row flex-wrap gap-3.5 shrink-0 mt-2 xl:mt-0 w-full xl:w-auto pb-2">
                    
                    {/* KEYCAP SRC_CODE BUTTON */}
                    <a 
                      href={project.github || "#"} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source code on GitHub`}
                      className="keycap-btn keycap-purple flex-1 xl:flex-none group relative flex items-center justify-center gap-1.5 lg:gap-2 px-3.5 lg:px-5 py-2 lg:py-2.5 font-mono text-[10px] lg:text-xs font-bold w-auto z-10"
                    >
                      <span className="absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none z-0">
                        <div className="-translate-x-full w-[200%] h-full bg-gradient-to-r from-transparent via-purple-400/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                      </span>
                      <GitBranch className="w-3 h-3 lg:w-4 lg:h-4 text-purple-600 dark:text-purple-300 transition-colors relative z-10" /> 
                      <span className="relative z-10">
                        src_code<span className="sr-only"> — {project.title}</span>
                      </span>
                    </a>

                    {/* KEYCAP LIVE BUTTON */}
                    {isLiveAvailable ? (
                      <a 
                        href={project.live} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live deployment`}
                        className="keycap-btn keycap-sky flex-1 xl:flex-none group relative flex items-center justify-center gap-1.5 lg:gap-2 px-3.5 lg:px-5 py-2 lg:py-2.5 font-mono text-[10px] lg:text-xs font-bold w-auto z-10"
                      >
                        <span className="absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none z-0">
                          <div className="-translate-x-full w-[200%] h-full bg-gradient-to-r from-transparent via-blue-400/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                        </span>
                        <span className="relative flex h-2 w-2 lg:h-2.5 lg:w-2.5 z-10">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 transition-all duration-300 bg-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,1)]"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 lg:h-2.5 lg:w-2.5 transition-all duration-300 bg-blue-500 drop-shadow-[0_0_5px_rgba(59,130,246,0.8)] group-hover:bg-blue-400"></span>
                        </span>
                        <span className="relative z-10">
                          Live<span className="sr-only"> — {project.title}</span>
                        </span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          alert("Status: Offline.\nThe live deployment for this project will be available soon.");
                        }}
                        aria-label={`${project.title} live deployment offline`}
                        className="keycap-btn keycap-muted cursor-not-allowed flex-1 xl:flex-none group relative flex items-center justify-center gap-1.5 lg:gap-2 px-3.5 lg:px-5 py-2 lg:py-2.5 font-mono text-[10px] lg:text-xs font-bold w-auto z-10"
                      >
                        <span className="relative flex h-2 w-2 lg:h-2.5 lg:w-2.5 z-10">
                          <span className="absolute inline-flex h-full w-full rounded-full opacity-75 bg-slate-400"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 lg:h-2.5 lg:w-2.5 bg-slate-500"></span>
                        </span>
                        <span className="relative z-10">Live</span>
                      </button>
                    )}
                  </div>
                </div>

              </IosCard>
            </motion.div>
          );
        })}
      </div>
      </div>
    </section>
  );
}