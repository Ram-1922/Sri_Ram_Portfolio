"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import TerminalToggle from "@/components/ui/TerminalToggle";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { scrollToWithLenis } from "@/components/SmoothScroll";
import { INTRO_COMPLETE_EVENT } from "@/components/ui/IntroVideoMorph";

const NAV_LINKS = [
  { name: "About Me", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Background", id: "education" },
  { name: "Achievements", id: "achievements" },
];

const ContactButton = ({ scrollTo }: { scrollTo: (id: string) => void }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => scrollTo("resume-contact")}
      className="keycap-btn keycap-sm keycap-primary relative px-3.5 py-1.5 sm:px-4 sm:py-2 font-mono text-[10px] sm:text-xs font-bold flex items-center gap-1.5 sm:gap-2"
    >
      <span
        aria-hidden="true"
        className="contact-dot-pulse w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-sky-400 dark:bg-sky-500 shadow-[0_0_8px_rgba(56,189,248,0.9)] shrink-0"
      />
      <span className="relative z-10 tracking-widest uppercase w-[55px] sm:w-[75px] text-center inline-block">
        {isHovered ? (
          <span className="text-sky-400 dark:text-sky-600">./CONN</span>
        ) : (
          "CONTACT"
        )}
      </span>
      <span className="absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none z-0">
        <motion.div
          initial={{ x: "-150%" }}
          animate={{ x: isHovered ? "150%" : "-150%" }}
          transition={{ duration: 0.7, ease: "linear", repeat: isHovered ? Infinity : 0 }}
          className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/25 dark:via-black/15 to-transparent skew-x-12"
        />
      </span>
    </motion.button>
  );
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [introReady, setIntroReady] = useState(false);

  // Keep navbar & scroll progress hidden until intro video syncs on homepage top load
  useEffect(() => {
    if (typeof window === "undefined") return;
    const markReady = () => setIntroReady(true);
    if (window.location.pathname !== "/" || window.scrollY > 180) {
      const rafId = window.requestAnimationFrame(markReady);
      return () => window.cancelAnimationFrame(rafId);
    }

    window.addEventListener(INTRO_COMPLETE_EVENT, markReady);
    const safetyTimer = window.setTimeout(markReady, 7500);

    return () => {
      window.removeEventListener(INTRO_COMPLETE_EVENT, markReady);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section accurately across tall sticky & dynamically mounted sections
  useEffect(() => {
    const sectionIds = [
      "hero",
      "skills",
      "projects",
      "education",
      "experience",
      "achievements",
      "resume-contact",
    ];
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const anchorY = window.innerHeight * 0.35;
      let currentId: string | null = null;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= anchorY) {
          currentId = id;
        }
      }

      const mapped =
        currentId === "hero" || currentId === null
          ? null
          : currentId === "experience"
          ? "education"
          : currentId;

      setActiveSection((prev) => (prev === mapped ? prev : mapped));
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const scrollTo = (id: string) => {
    scrollToWithLenis(`#${id}`, -80);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-3 sm:pt-4 lg:pt-5 px-4 pointer-events-none">
        <div
          style={{
            transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, -24px, 0)",
            opacity: introReady ? 1 : 0,
          }}
          className={`${
            introReady ? "header-ready pointer-events-auto" : "pointer-events-none"
          } w-full flex justify-center transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity]`}
        >
        <div
          className={`relative flex items-center justify-between gap-2 sm:gap-4 lg:gap-6 px-4 sm:px-6 transition-[background-color,border-color,box-shadow,padding,max-width] duration-500 rounded-full w-full ${
            isScrolled
              ? "max-w-[940px] py-2 sm:py-2.5 bg-white/80 dark:bg-[#0b0b0d]/90 backdrop-blur-2xl backdrop-saturate-150 border border-white/80 dark:border-white/[0.11] shadow-[0_8px_32px_rgba(15,23,42,0.1),0_2px_6px_rgba(15,23,42,0.05),inset_0_1px_1px_rgba(255,255,255,0.95)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.8),0_2px_8px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.12)]"
              : "max-w-[1080px] py-2.5 sm:py-3.5 bg-white/45 dark:bg-[#0a0a0c]/65 backdrop-blur-xl border border-slate-200/60 dark:border-white/[0.08] shadow-[0_4px_20px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]"
          }`}
        >
          {/* Specular Top Rim Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 dark:via-sky-400/40 to-transparent"
          />

          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => scrollToWithLenis(0)}
            className="group flex items-center gap-2 text-base sm:text-lg lg:text-xl font-heading font-black cursor-pointer tracking-tight flex-shrink-0 transition-transform duration-300 hover:scale-[1.03] text-slate-900 dark:text-white"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gradient-to-tr from-blue-500 to-cyan-400" />
            </span>
            <span>
              Sri Ram<span className="text-blue-500">.</span>
            </span>
          </button>

          {/* Navigation Links (Desktop) - Classic Pill Style */}
          <nav
            className="hidden md:flex items-center relative z-10 flex-1 justify-center gap-1"
            onMouseLeave={() => setHoveredLink(null)}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  className={`relative px-3.5 lg:px-4 py-1.5 sm:py-2 text-xs lg:text-sm font-semibold transition-colors tracking-wide whitespace-nowrap rounded-full cursor-pointer ${
                    isActive
                      ? "text-blue-600 dark:text-sky-400"
                      : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-blue-500/10 dark:bg-sky-400/15 border border-blue-500/25 dark:border-sky-400/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_16px_rgba(56,189,248,0.18)] -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {hoveredLink === link.name && !isActive && (
                    <motion.div
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 bg-slate-100 dark:bg-white/10 rounded-full -z-20"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]" />
                    )}
                    {link.name}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 ml-auto">
            <TerminalToggle />
            <ContactButton scrollTo={scrollTo} />
          </div>
        </div>
        </div>
      </header>

      <ScrollProgress
        className={`top-0 h-[2px] lg:h-[3px] z-[101] transition-opacity duration-500 ${
          introReady ? "opacity-90" : "opacity-0 pointer-events-none"
        }`}
      />
    </>
  );
}
