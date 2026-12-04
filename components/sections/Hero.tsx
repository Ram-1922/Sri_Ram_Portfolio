"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO_DATA, HERO_ROLES } from "@/data";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { Terminal, FileUser, FolderOpenDot } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { scrollToWithLenis } from "@/components/SmoothScroll";
import { IntroVideoMorph } from "@/components/ui/IntroVideoMorph";

gsap.registerPlugin(ScrollTrigger);

const LightRays = dynamic(() => import("@/components/ui/LightRays"), { ssr: false });

export default function Hero() {
  const { name, intro, status } = PORTFOLIO_DATA.hero;
  const firstName = name.replace(/\s+M$/i, "");
  const [roleIndex, setRoleIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const { resolvedTheme } = useTheme();

  const heroTrackRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const parallaxLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setIsDesktop(window.innerWidth >= 1024);
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // GSAP ScrollTrigger zoom + modern synced animations + desktop pointer parallax (desktop only)
  useGSAP(
    () => {
      if (!mounted || !heroSectionRef.current || window.innerWidth < 1024) return;

      const mm = gsap.matchMedia();

      // Shared helper to build the scroll-synced timeline
      const buildZoomTimeline = (
        scrollTriggerConfig: ScrollTrigger.Vars,
        targetScale: number,
        targetOrigin: string,
        holdDuration = 0
      ) => {
        const tl = gsap.timeline({ scrollTrigger: scrollTriggerConfig });

        // 1. Full-body portrait smoothly zooms into upper-body framing (centered on head + shoulders)
        tl.fromTo(
          ".hero-scroll-zoom",
          { scale: 1, xPercent: 0, yPercent: 0 },
          {
            scale: targetScale,
            xPercent: 1.5,
            yPercent: 2,
            transformOrigin: targetOrigin,
            duration: 1,
            ease: "none",
          },
          0
        )
          // 2. Dual-tone radial aura expands behind the collar/head as the zoom settles
          .fromTo(
            ".hero-aura",
            { scale: 0.88, yPercent: 4, opacity: 0.5 },
            { scale: 1.32, yPercent: -6, opacity: 0.9, duration: 1, ease: "none" },
            0
          )
          // 3. Outer segmented SVG orbital ring rotates & frames the zoomed upper body
          .fromTo(
            ".hero-ring-outer",
            { scale: 0.86, yPercent: 4, rotation: 0, opacity: 0.5 },
            { scale: 1.12, yPercent: -4, rotation: 45, opacity: 0.95, duration: 1, ease: "none" },
            0
          )
          // 4. Inner luminous glass halo aligns cleanly behind the shoulders & face
          .fromTo(
            ".hero-ring-inner",
            { scale: 0.8, yPercent: 4, opacity: 0.45 },
            { scale: 1.05, yPercent: -6, opacity: 1, duration: 1, ease: "none" },
            0
          )
          // 5. Developer viewfinder brackets glide outward & upward for 3D depth
          .fromTo(
            ".hero-bracket-left",
            { x: 0, y: 0, scale: 0.95, opacity: 0.6 },
            { x: -34, y: -22, scale: 1.16, opacity: 1, duration: 1, ease: "none" },
            0
          )
          .fromTo(
            ".hero-bracket-right",
            { x: 0, y: 0, scale: 0.95, opacity: 0.6 },
            { x: 34, y: -12, scale: 1.16, opacity: 1, duration: 1, ease: "none" },
            0
          )
          // 6. Grounded shoe shadow fades naturally as camera zooms up to the portrait
          .fromTo(
            ".hero-floor-shadow",
            { opacity: 0.65, scaleX: 1 },
            { opacity: 0, scaleX: 1.35, duration: 1, ease: "none" },
            0
          )
          // 7. Ambient orb & left copy column subtle depth sync
          .fromTo(
            ".hero-ambient-orb",
            { scale: 1, opacity: 0.08 },
            { scale: 1.18, opacity: 0.16, duration: 1, ease: "none" },
            0
          )
          .fromTo(
            ".hero-copy",
            { y: 0 },
            { y: -24, duration: 1, ease: "none" },
            0
          );

        // Hold cleanly at full zoom before unpinning so scroll pauses briefly on the zoomed portrait
        if (holdDuration > 0) {
          tl.to({}, { duration: holdDuration });
        }

        return tl;
      };

      // Desktop: CSS sticky holds hero stage while ScrollTrigger scrubs zoom across the 740px track (zero pin-spacer CLS)
      mm.add("(min-width: 1024px)", () => {
        if (!heroTrackRef.current) return;
        buildZoomTimeline(
          {
            trigger: heroTrackRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
          2.05,
          "48.2% 4%",
          0.55
        );

        // Subtle pointer parallax on the outer orbital/bracket layer (kept separate from scroll-zoomed nodes)
        if (parallaxLayerRef.current && heroSectionRef.current) {
          const xTo = gsap.quickTo(parallaxLayerRef.current, "x", { duration: 0.6, ease: "power3.out" });
          const yTo = gsap.quickTo(parallaxLayerRef.current, "y", { duration: 0.6, ease: "power3.out" });

          const sectionEl = heroSectionRef.current;
          const handlePointerMove = (e: PointerEvent) => {
            const rect = sectionEl.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;
            xTo(relX * 22);
            yTo(relY * 16);
          };
          const handlePointerLeave = () => {
            xTo(0);
            yTo(0);
          };

          sectionEl.addEventListener("pointermove", handlePointerMove);
          sectionEl.addEventListener("pointerleave", handlePointerLeave);

          return () => {
            sectionEl.removeEventListener("pointermove", handlePointerMove);
            sectionEl.removeEventListener("pointerleave", handlePointerLeave);
          };
        }
      });

      // Mobile / Tablet: Keep full-body portrait unzoomed cleanly (no scroll zoom)
      mm.add("(max-width: 1023px)", () => {
        gsap.set(".hero-scroll-zoom", { clearProps: "transform" });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: heroTrackRef, dependencies: [mounted] }
  );

  const isDark = resolvedTheme === "dark";

  return (
    <div ref={heroTrackRef} className="relative w-full lg:h-[calc(100dvh+740px)]">
      <section
        id="hero"
        ref={heroSectionRef}
        className="relative lg:sticky lg:top-0 min-h-[100dvh] lg:h-[100dvh] select-none py-5 w-full flex items-center justify-center overflow-hidden px-6 md:px-12 lg:px-24 transition-colors duration-500 bg-white dark:bg-[#030305]"
      >
      <IntroVideoMorph targetId="hero-name-target" onComplete={() => setIntroDone(true)} />
      {mounted && isDesktop && isDark && (
        <div className="hero-light-rays absolute inset-0 z-[1] pointer-events-none opacity-100 block will-change-[opacity,filter]">
          <LightRays
            raysOrigin="top-center"
            raysColor="#75b2fc"
            raysSpeed={1}
            lightSpread={0.8}
            rayLength={5}
            followMouse={true}
            mouseInfluence={0.7}
            noiseAmount={0}
            distortion={0}
            pulsating={false}
            fadeDistance={0.7}
            saturation={1.4}
          />
        </div>
      )}

      <div className="absolute inset-0 flex items-center justify-center z-[0] pointer-events-none">
        <div className="hero-ambient-orb w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] lg:w-[1000px] lg:h-[1000px] bg-blue-500/10 rounded-full blur-[80px] lg:blur-[200px] will-change-transform" />
      </div>

      <div className="max-w-[1400px] w-full flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-14 items-center z-10 text-left pt-24 sm:pt-28 lg:pt-28 pb-8 lg:pb-10">
        {/* LEFT COLUMN: Typography, CTAs & Terminal Status */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="hero-copy order-last lg:order-first flex flex-col items-start gap-4 lg:gap-6 w-full lg:col-span-7"
        >
          <div>
            <h1
              id="hero-name-target"
              className={`text-[clamp(1.9rem,5.4dvh+1.8vw,4.5rem)] font-heading font-black tracking-tighter mb-1 lg:mb-3 text-slate-900 dark:text-white leading-tight whitespace-nowrap ${
                introDone ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="text-slate-900 dark:text-white">{firstName} </span>
              <span className="text-[#3086f7]">M.</span>
            </h1>
            <motion.div
              initial={false}
              animate={introDone ? { y: 0 } : { y: 12 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="h-8 sm:h-12 lg:h-14 overflow-hidden mt-1 flex items-center justify-start w-full"
            >
              <AnimatePresence mode="wait">
                <motion.h2
                  key={roleIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="text-xl sm:text-4xl lg:text-5xl font-heading font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 whitespace-nowrap py-1"
                >
                  {HERO_ROLES[roleIndex]}
                </motion.h2>
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.p
            initial={false}
            animate={introDone ? { y: 0 } : { y: 12 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed tracking-wide max-w-xl px-0 mt-2 lg:mt-0"
          >
            {intro}
          </motion.p>

          <motion.div
            initial={false}
            animate={introDone ? { y: 0 } : { y: 12 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 lg:gap-5 mt-4 lg:mt-8 w-full sm:w-auto px-0 pb-2"
          >
            <motion.a
              href="#resume-contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToWithLenis("#resume-contact", -80);
              }}
              whileHover="hover"
              initial="initial"
              className="keycap-btn keycap-primary relative w-full sm:w-auto flex items-center justify-center gap-2 lg:gap-3 px-6 py-3 lg:px-8 lg:py-3.5 font-mono text-xs sm:text-sm lg:text-base font-bold group"
            >
              <FileUser className="w-4 h-4 lg:w-5 lg:h-5 text-blue-400 dark:text-blue-600 relative z-10" />
              <span className="relative z-10 whitespace-nowrap">View_Resume</span>
              <span className="absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none">
                <motion.div
                  variants={{
                    initial: { x: "-100%" },
                    hover: { x: "100%" },
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="w-full h-full bg-gradient-to-r from-transparent via-blue-500/25 to-transparent skew-x-12"
                />
              </span>
            </motion.a>

            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToWithLenis("#projects", -80);
              }}
              className="keycap-btn keycap-neutral relative w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 lg:px-8 lg:py-3.5 font-mono text-xs sm:text-sm lg:text-base font-bold hover:text-blue-600 dark:hover:text-sky-300 group"
            >
              <FolderOpenDot className="w-4 h-4 lg:w-5 lg:h-5 text-slate-500 dark:text-slate-400 group-hover:text-blue-500 dark:group-hover:text-sky-400 transition-colors" />
              <span className="whitespace-nowrap">Featured_Work</span>
            </a>
          </motion.div>

          <motion.div
            initial={false}
            animate={introDone ? { y: 0 } : { y: 12 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="ios-3d-card flex items-center justify-start mb-5 gap-2 lg:gap-3 mt-4 lg:mt-8 px-4 py-3 lg:px-5 lg:py-3.5 rounded-2xl w-fit mx-0"
          >
            <Terminal className="text-blue-600 dark:text-blue-400 shrink-0 w-4 h-4 lg:w-5 lg:h-5" />
            <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-mono tracking-wider font-medium">
              {status}
            </span>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: Full-Body Portrait Stage with Synced Orbital Rings, Glow & Zoom */}
        <motion.div
          initial={false}
          animate={introDone ? { y: 0 } : { y: 18 }}
          transition={{ duration: 0.8, delay: 0.08, ease: "easeOut" }}
          className="order-first lg:order-last flex justify-center items-center h-[clamp(340px,54dvh,540px)] lg:h-[clamp(480px,72dvh,680px)] w-full lg:col-span-5 relative mt-2 lg:mt-0"
        >
          <div className="relative w-full h-full flex justify-center items-center">
            {/* Pointer-parallax layer for modern orbital backdrop & brackets */}
            <div
              ref={parallaxLayerRef}
              className="absolute inset-0 flex justify-center items-center pointer-events-none will-change-transform"
            >
              {/* Dual-tone Radial Aura */}
              <div className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] pointer-events-none">
                <div
                  className="hero-aura w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] lg:w-[390px] lg:h-[390px] rounded-full blur-[70px] lg:blur-[95px] will-change-transform bg-[radial-gradient(circle,rgba(59,130,246,0.24)_0%,rgba(14,165,233,0.14)_45%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(56,189,248,0.38)_0%,rgba(59,130,246,0.22)_45%,transparent_72%)]"
                />
              </div>

              {/* Outer Segmented Precision SVG Ring (rotates & expands synced with zoom) */}
              <div className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] pointer-events-none">
                <svg
                  viewBox="0 0 400 400"
                  className="hero-ring-outer w-[270px] h-[270px] sm:w-[350px] sm:h-[350px] lg:w-[430px] lg:h-[430px] will-change-transform text-blue-500 dark:text-blue-400"
                >
                  <defs>
                    <linearGradient id="heroRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="currentColor" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#818cf8" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="200"
                    cy="200"
                    r="186"
                    fill="none"
                    stroke="url(#heroRingGrad)"
                    strokeWidth="1.5"
                    strokeDasharray="10 10 48 10"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="164"
                    fill="none"
                    className="stroke-blue-500/15 dark:stroke-slate-400/20"
                    strokeWidth="1"
                  />
                  {/* Cardinal precision ticks */}
                  <line x1="200" y1="4" x2="200" y2="18" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                  <line x1="200" y1="382" x2="200" y2="396" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                  <line x1="4" y1="200" x2="18" y2="200" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
                  <line x1="382" y1="200" x2="396" y2="200" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              {/* Inner Luminous Glass Halo */}
              <div className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] pointer-events-none">
                <div
                  className="hero-ring-inner w-[210px] h-[210px] sm:w-[270px] sm:h-[270px] lg:w-[330px] lg:h-[330px] rounded-full border border-blue-500/30 dark:border-blue-400/45 shadow-[0_0_28px_rgba(59,130,246,0.16),inset_0_0_20px_rgba(34,211,238,0.1)] dark:shadow-[0_0_36px_rgba(59,130,246,0.22),inset_0_0_28px_rgba(34,211,238,0.16)] will-change-transform"
                />
              </div>

              {/* Viewfinder Code Brackets synced in 3D parallax with the zoom */}
              <div
                className="hero-bracket-left absolute top-[22%] left-[4%] sm:left-[10%] lg:-left-2 text-[clamp(44px,8vw,82px)] font-mono font-light text-transparent select-none z-[3] will-change-transform [-webkit-text-stroke:1.75px_rgba(59,130,246,0.65)] dark:[-webkit-text-stroke:1.75px_rgba(96,165,250,0.8)] [text-shadow:0_0_14px_rgba(59,130,246,0.25)] dark:[text-shadow:0_0_24px_rgba(56,189,248,0.45)]"
              >
                {"<"}
              </div>
              <div
                className="hero-bracket-right absolute bottom-[28%] right-[4%] sm:right-[10%] lg:-right-2 text-[clamp(44px,8vw,82px)] font-mono font-light text-transparent select-none z-[3] will-change-transform [-webkit-text-stroke:1.75px_rgba(59,130,246,0.65)] dark:[-webkit-text-stroke:1.75px_rgba(96,165,250,0.8)] [text-shadow:0_0_14px_rgba(59,130,246,0.25)] dark:[text-shadow:0_0_24px_rgba(56,189,248,0.45)]"
              >
                {">"}
              </div>
            </div>

            {/* Grounded Shoe Shadow (fades smoothly as scroll zooms into upper body) */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-[3] pointer-events-none">
              <div className="hero-floor-shadow w-[180px] sm:w-[220px] lg:w-[250px] h-5 rounded-full bg-slate-900/25 dark:bg-blue-500/20 blur-md will-change-transform" />
            </div>

            {/* Clipped & Bottom-Faded Portrait Stage */}
            <div
              className="relative z-[4] w-full max-w-[520px] h-full overflow-hidden flex justify-center items-end pointer-events-none"
              style={{
                WebkitMaskImage: "linear-gradient(to bottom, black 84%, transparent 100%)",
                maskImage: "linear-gradient(to bottom, black 84%, transparent 100%)",
              }}
            >
              <div className="h-full aspect-[682/1024] flex items-end justify-center">
                <Image
                  src="/profile-full.png"
                  alt={name}
                  width={1004}
                  height={1506}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 340px, (max-width: 1023px) 420px, 502px"
                  className="hero-scroll-zoom w-full h-full object-contain will-change-transform drop-shadow-xl dark:drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] pointer-events-auto"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
    </div>
  );
}
