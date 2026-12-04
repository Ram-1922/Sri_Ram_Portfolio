"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-bleed dark-gray backdrop (#1b1f27 for both light & dark themes)
 * with a Poly Haven-style sticky viewport window and GSAP ScrollTrigger parallax depth.
 */
export function PolyHavenHeroBg() {
  const trackRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!trackRef.current || !parallaxRef.current) return;

      gsap.fromTo(
        parallaxRef.current,
        { yPercent: -10, scale: 1.06 },
        {
          yPercent: 10,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        }
      );
    },
    { scope: trackRef }
  );

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-clip"
    >
      {/* Viewport-pinned dark gray window clipped to section bounds (Poly Haven scroll reveal) */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#1b1f27]">
        <div
          ref={parallaxRef}
          className="absolute -inset-x-[4%] -inset-y-[12%] will-change-transform"
        >
          {/* Matte tonal gradient depth & subtle neutral slate lines (no glow / no light rays) */}
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />
        </div>

        {/* Soft edge fades */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1b1f27]/90 to-transparent z-[2] pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1b1f27]/90 to-transparent z-[2] pointer-events-none" />
      </div>
    </div>
  );
}
