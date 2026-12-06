"use client";

import { useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export type OrbitalVariant = "radar" | "vortex" | "bloom" | "orbit" | "snap";

interface SectionOrbitalCircleProps {
  align?: "left" | "right";
  variant?: OrbitalVariant;
  className?: string;
}

export function SectionOrbitalCircle({
  align = "left",
  variant = "radar",
  className,
}: SectionOrbitalCircleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hoverLayerRef = useRef<HTMLDivElement>(null);
  const animWrapRef = useRef<HTMLDivElement>(null);
  const outerSvgRef = useRef<SVGSVGElement>(null);
  const innerRingRef = useRef<HTMLDivElement>(null);
  const gradientId = useId();

  useGSAP(
    () => {
      if (!containerRef.current || !animWrapRef.current || !outerSvgRef.current || !innerRingRef.current) return;

      const titleTrigger = containerRef.current.parentElement || containerRef.current;
      const scanDir = align === "right" ? -1 : 1;
      const animWrap = animWrapRef.current;
      const outerSvg = outerSvgRef.current;
      const innerRing = innerRingRef.current;

      // 3-second entrance timeline triggered cleanly when the section title enters view
      const tl = gsap.timeline({
        paused: true,
        delay: 0.15,
      });

      if (variant === "radar") {
        // 3.0s Rapid radar search, triangulation & precision lock
        tl.fromTo(
          animWrap,
          { x: 90 * scanDir, y: -26, scale: 0.65, rotation: -140 * scanDir, opacity: 0.35 },
          { x: -48 * scanDir, y: 22, scale: 1.16, rotation: 85 * scanDir, opacity: 1, duration: 0.8, ease: "power2.out" }
        )
          .to(animWrap, { x: 34 * scanDir, y: -18, scale: 0.92, rotation: -42 * scanDir, duration: 0.8, ease: "power2.inOut" })
          .to(animWrap, { x: -12 * scanDir, y: 8, scale: 1.05, rotation: 14 * scanDir, duration: 0.7, ease: "power2.inOut" })
          .to(animWrap, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.7, ease: "power3.out" });
      } else if (variant === "vortex") {
        // 3.0s Counter-rotating spiral vortex & elastic inner core settle
        tl.fromTo(
          outerSvg,
          { scale: 1.55, rotation: -360 * scanDir, opacity: 0.35 },
          { scale: 0.95, rotation: 24 * scanDir, opacity: 1, duration: 1.8, ease: "power2.out" },
          0
        )
          .to(outerSvg, { scale: 1, rotation: 0, duration: 1.2, ease: "power3.out" }, 1.8)
          .fromTo(
            innerRing,
            { scale: 0.25, opacity: 0.35 },
            { scale: 1.18, opacity: 1, duration: 1.5, ease: "power2.out" },
            0
          )
          .to(innerRing, { scale: 1, duration: 1.5, ease: "elastic.out(1, 0.55)" }, 1.5);
      } else if (variant === "bloom") {
        // 3.0s Kinetic radial burst, breathing orbital drift & crisp settle
        tl.fromTo(
          animWrap,
          { scale: 0.25, rotation: -120 * scanDir, opacity: 0.35 },
          { scale: 1.28, rotation: 45 * scanDir, opacity: 1, duration: 1.0, ease: "power3.out" }
        )
          .to(animWrap, { scale: 0.92, rotation: -18 * scanDir, duration: 1.1, ease: "power2.inOut" })
          .to(animWrap, { scale: 1, rotation: 0, duration: 0.9, ease: "back.out(1.6)" });
      } else if (variant === "orbit") {
        // 3.0s Curved slingshot orbital arc around the title
        tl.fromTo(
          animWrap,
          { x: -88 * scanDir, y: 56, scale: 0.6, rotation: -180 * scanDir, opacity: 0.35 },
          { x: 38 * scanDir, y: -26, scale: 1.15, rotation: 48 * scanDir, opacity: 1, duration: 1.1, ease: "power2.out" }
        )
          .to(animWrap, { x: -18 * scanDir, y: 14, scale: 0.95, rotation: -16 * scanDir, duration: 1.0, ease: "power2.inOut" })
          .to(animWrap, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.9, ease: "power3.out" });
      } else if (variant === "snap") {
        // 3.0s 3D perspective tumble & crisp flat lock
        tl.fromTo(
          animWrap,
          {
            rotateX: 62,
            rotateY: -48 * scanDir,
            rotation: -140 * scanDir,
            scale: 0.6,
            opacity: 0.35,
            transformPerspective: 900,
          },
          {
            rotateX: -18,
            rotateY: 16 * scanDir,
            rotation: 22 * scanDir,
            scale: 1.12,
            opacity: 1,
            duration: 1.4,
            ease: "power2.out",
          }
        )
          .to(animWrap, { rotateX: 8, rotateY: -6 * scanDir, rotation: -8 * scanDir, scale: 0.96, duration: 0.8, ease: "power2.inOut" })
          .to(animWrap, { rotateX: 0, rotateY: 0, rotation: 0, scale: 1, duration: 0.8, ease: "back.out(1.5)" });
      }

      // Sync inner halo pulse across the 3.0s animation for non-vortex variants
      const innerTl =
        variant !== "vortex"
          ? gsap
              .timeline({ paused: true, delay: 0.15 })
              .fromTo(innerRing, { scale: 0.6, opacity: 0.4 }, { scale: 1.16, opacity: 1, duration: 1.4, ease: "power2.out" })
              .to(innerRing, { scale: 0.94, duration: 0.8, ease: "power2.inOut" })
              .to(innerRing, { scale: 1, duration: 0.8, ease: "power3.out" })
          : null;

      ScrollTrigger.create({
        trigger: titleTrigger,
        start: "top 80%",
        once: true,
        invalidateOnRefresh: true,
        onEnter: () => {
          tl.play(0);
          innerTl?.play(0);
        },
      });

      // Mouse-hover reaction on the enclosing title container
      const hoverTarget = containerRef.current.parentElement;
      const hoverLayer = hoverLayerRef.current;
      if (hoverTarget && hoverLayer) {
        const xTo = gsap.quickTo(hoverLayer, "x", { duration: 0.4, ease: "power3.out" });
        const yTo = gsap.quickTo(hoverLayer, "y", { duration: 0.4, ease: "power3.out" });
        let cachedRect: DOMRect | null = null;

        const handlePointerEnter = () => {
          cachedRect = hoverTarget.getBoundingClientRect();
          gsap.to(hoverLayer, {
            scaleX: 1.1,
            scaleY: 1.1,
            rotation: 26 * scanDir,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        };

        const handlePointerMove = (e: PointerEvent) => {
          const rect = cachedRect ?? hoverTarget.getBoundingClientRect();
          cachedRect = rect;
          const relX = (e.clientX - rect.left) / (rect.width || 1) - 0.5;
          const relY = (e.clientY - rect.top) / (rect.height || 1) - 0.5;
          xTo(relX * 24);
          yTo(relY * 18);
        };

        const handlePointerLeave = () => {
          cachedRect = null;
          xTo(0);
          yTo(0);
          gsap.to(hoverLayer, {
            scaleX: 1,
            scaleY: 1,
            rotation: 0,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
          });
        };

        hoverTarget.addEventListener("pointerenter", handlePointerEnter);
        hoverTarget.addEventListener("pointermove", handlePointerMove);
        hoverTarget.addEventListener("pointerleave", handlePointerLeave);

        return () => {
          hoverTarget.removeEventListener("pointerenter", handlePointerEnter);
          hoverTarget.removeEventListener("pointermove", handlePointerMove);
          hoverTarget.removeEventListener("pointerleave", handlePointerLeave);
        };
      }
    },
    { scope: containerRef, dependencies: [align, variant] }
  );

  const posClass =
    align === "right"
      ? "-top-14 -left-14 sm:-left-20 lg:left-auto lg:-right-24"
      : "-top-14 -left-14 sm:-left-20 lg:-left-24";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "absolute pointer-events-none select-none -z-10 w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] flex items-center justify-center opacity-80 dark:opacity-45",
        posClass,
        className
      )}
    >
      <div ref={hoverLayerRef} className="w-full h-full flex items-center justify-center will-change-transform">
        <div ref={animWrapRef} className="relative w-full h-full flex items-center justify-center will-change-transform">
          {/* Bright Sky-Cyan Gradient SVG Orbital Ring (no dark colors) */}
          <svg
            ref={outerSvgRef}
            viewBox="0 0 400 400"
            className="w-full h-full will-change-transform"
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.92" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <circle
              cx="200"
              cy="200"
              r="184"
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="2.4"
              strokeDasharray="12 12 52 12"
            />
            <circle
              cx="200"
              cy="200"
              r="158"
              fill="none"
              stroke="rgba(56, 189, 248, 0.34)"
              strokeWidth="1.5"
            />
            <line x1="200" y1="6" x2="200" y2="22" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="200" y1="378" x2="200" y2="394" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="6" y1="200" x2="22" y2="200" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="378" y1="200" x2="394" y2="200" stroke="#60a5fa" strokeWidth="2.8" strokeLinecap="round" />
          </svg>

          {/* Inner Luminous Sky-Cyan Glass Halo */}
          <div
            ref={innerRingRef}
            className="absolute w-[124px] h-[124px] sm:w-[152px] sm:h-[152px] rounded-full border-2 will-change-transform"
            style={{
              borderColor: "rgba(56, 189, 248, 0.48)",
              boxShadow: "0 0 24px rgba(56, 189, 248, 0.24), inset 0 0 18px rgba(125, 211, 252, 0.18)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
