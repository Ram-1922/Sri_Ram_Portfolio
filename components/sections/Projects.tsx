"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data";
import { GitBranch, Rocket, X } from "lucide-react";
import { IosCard } from "@/components/ui/IosCard";
import { SectionOrbitalCircle } from "@/components/ui/SectionOrbitalCircle";
import { PolyHavenHeroBg } from "@/components/ui/PolyHavenHeroBg";
import { ViewportMount } from "@/components/ui/ViewportMount";

const emptySubscribe = () => () => {};

export default function Projects() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [offlineProject, setOfflineProject] = useState<string | null>(null);

  useEffect(() => {
    if (!offlineProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOfflineProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [offlineProject]);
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
            {"// Selected_Builds"}
          </p>
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 dark:text-slate-200 font-medium leading-relaxed">
            Selected projects demonstrating AI integration, intelligent state management, and full-stack architecture.
          </p>
        </motion.div>
      </div>

      <div className="w-full lg:w-2/3 flex flex-col gap-10 lg:gap-[15vh] pb-[5vh] lg:pb-[10vh] relative z-20">
        <ViewportMount fallbackHeight="1700px" rootMargin="1400px 0px">
          {PORTFOLIO_DATA.projects.map((project, idx) => {
          // Check if the project has a valid live link
          const isLiveAvailable = project.live && project.live !== "#" && project.live !== "";

          return (
            <div
              key={idx}
              className="relative lg:sticky lg:top-32 rounded-[2rem] lg:rounded-[2.5rem] z-10"
            >
              <IosCard
                tiltStrength={1.6}
                scrollSlant={false}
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
                        onClick={() => setOfflineProject(project.title)}
                        aria-label={`${project.title} live deployment status`}
                        className="keycap-btn keycap-muted cursor-pointer flex-1 xl:flex-none group relative flex items-center justify-center gap-1.5 lg:gap-2 px-3.5 lg:px-5 py-2 lg:py-2.5 font-mono text-[10px] lg:text-xs font-bold w-auto z-10"
                      >
                        <span className="relative flex h-2 w-2 lg:h-2.5 lg:w-2.5 z-10">
                          <span className="relative inline-flex rounded-full h-2 w-2 lg:h-2.5 lg:w-2.5 bg-slate-500 dark:bg-slate-400"></span>
                        </span>
                        <span className="relative z-10">Live</span>
                      </button>
                    )}
                  </div>
                </div>

              </IosCard>
            </div>
          );
          })}
        </ViewportMount>
      </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {offlineProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setOfflineProject(null)}
                className="fixed inset-0 z-[9990] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
                role="dialog"
                aria-modal="true"
                aria-labelledby="offline-deploy-title"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="ios-3d-card relative w-full max-w-md rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-white/10 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setOfflineProject(null)}
                    aria-label="Close popup"
                    className="absolute top-4 right-4 p-1.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-sky-400">
                      <Rocket className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-blue-600 dark:text-sky-400 font-bold">
                        {offlineProject}
                      </p>
                      <h4
                        id="offline-deploy-title"
                        className="text-lg font-heading font-bold text-slate-900 dark:text-white leading-tight"
                      >
                        Deployment Status
                      </h4>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed mb-5">
                    This is not deployed yet. It will be deployed soon.
                  </p>

                  <button
                    type="button"
                    onClick={() => setOfflineProject(null)}
                    className="keycap-btn keycap-primary w-full py-2.5 font-mono text-xs font-bold cursor-pointer"
                  >
                    Okay
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}