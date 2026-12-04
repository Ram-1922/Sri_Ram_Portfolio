"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Compass, MapPinOff, Terminal } from "lucide-react";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { IosCard } from "@/components/ui/IosCard";
import { SectionOrbitalCircle } from "@/components/ui/SectionOrbitalCircle";
import TerminalToggle from "@/components/ui/TerminalToggle";

export default function NotFoundView() {
  const pathname = usePathname();

  return (
    <main className="min-h-screen bg-background dark:bg-[#030305] text-slate-900 dark:text-slate-100 relative overflow-hidden flex flex-col justify-center items-center px-4 py-16 transition-colors duration-500">
      {/* Same hollow-space flickering grid backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <FlickeringGrid
          className="w-full h-full"
          squareSize={4}
          gridGap={8}
          color="#3b82f6"
          maxOpacity={0.22}
          flickerChance={0.14}
          hollow={true}
        />
      </div>

      {/* Minimal Top Bar with Theme Switcher */}
      <div className="fixed top-5 inset-x-0 px-6 sm:px-10 flex items-center justify-between z-20 max-w-6xl mx-auto">
        <Link
          href="/"
          className="font-mono text-xs sm:text-sm font-bold tracking-widest text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 transition-colors flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          SRI_RAM.PORTFOLIO
        </Link>
        <TerminalToggle />
      </div>

      {/* Centered Custom 404 Cyber Card */}
      <div className="relative z-10 w-full max-w-xl">
        <div className="relative flex flex-col items-center">
          <SectionOrbitalCircle align="left" variant="radar" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <IosCard
            tiltStrength={1.8}
            slantDirection="none"
            scrollSlant={false}
            className="w-full rounded-[2rem] sm:rounded-[2.5rem] p-7 sm:p-10 text-center relative overflow-hidden font-mono"
          >
            {/* Animated Lost Compass + MapPinOff Icon Cluster */}
            <div className="relative z-10 flex flex-col items-center mb-5">
              <div className="relative w-20 h-20 rounded-2xl bg-blue-500/10 dark:bg-sky-500/10 border border-blue-500/30 dark:border-sky-400/35 flex items-center justify-center shadow-[0_0_28px_rgba(56,189,248,0.22)]">
                <motion.div
                  animate={{ rotate: [0, 28, -22, 12, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Compass className="w-10 h-10 text-blue-600 dark:text-sky-400" />
                </motion.div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white dark:bg-[#0d1018] border border-blue-500/40 dark:border-sky-400/50 flex items-center justify-center shadow-md">
                  <MapPinOff className="w-3.5 h-3.5 text-rose-500" />
                </span>
              </div>
            </div>

            {/* 404 Big Display */}
            <div className="relative z-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-blue-600 dark:text-sky-400 mb-1">
                Signal Lost // Off Route
              </p>
              <h1 className="text-6xl sm:text-8xl font-heading font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-blue-700 to-sky-500 dark:from-white dark:via-sky-300 dark:to-blue-600 leading-none mb-4">
                404
              </h1>

              <h2 className="text-lg sm:text-2xl font-heading font-bold text-slate-900 dark:text-white mb-2">
                Hey buddy, you are on the wrong page!
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed mb-6">
                Looks like this route drifted outside my portfolio coordinates. Jump back home to explore my work cleanly.
              </p>

              {/* Terminal Route Pill */}
              <div className="mx-auto max-w-md mb-7 px-4 py-2.5 rounded-xl bg-slate-100/90 dark:bg-[#05070b] border border-slate-300/80 dark:border-white/10 text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 flex items-center justify-center gap-2 overflow-hidden">
                <Terminal className="w-3.5 h-3.5 text-blue-500 dark:text-sky-400 shrink-0" />
                <span className="truncate">
                  ROUTE: <span className="text-rose-500 font-bold">{pathname || "/unknown"}</span> · 404 NOT FOUND
                </span>
              </div>

              {/* 3D Keycap Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3.5 pb-2">
                <Link
                  href="/"
                  className="keycap-btn keycap-sky-solid px-6 py-3 font-mono text-xs sm:text-sm font-bold flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Home
                </Link>
                <Link
                  href="/#projects"
                  className="keycap-btn keycap-neutral px-5 py-3 font-mono text-xs sm:text-sm font-bold flex items-center gap-2"
                >
                  <Compass className="w-4 h-4 text-blue-500 dark:text-sky-400" />
                  Featured Work
                </Link>
              </div>
            </div>
          </IosCard>
        </motion.div>
      </div>
    </main>
  );
}
