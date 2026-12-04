"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";

export type ThemeTransitionMode = "to-dark" | "to-light" | null;

interface ThemeTransitionOverlayProps {
  mode: ThemeTransitionMode;
  onApplyTheme: () => void;
  onComplete: () => void;
}

export function ThemeTransitionOverlay({
  mode,
  onApplyTheme,
  onComplete,
}: ThemeTransitionOverlayProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const blackoutRef = useRef<HTMLDivElement>(null);
  const brightFlashRef = useRef<HTMLDivElement>(null);

  const applyThemeRef = useRef(onApplyTheme);
  const completeRef = useRef(onComplete);
  applyThemeRef.current = onApplyTheme;
  completeRef.current = onComplete;

  useEffect(() => {
    if (!mode || !rootRef.current) return;

    const existingRays = document.querySelector<HTMLElement>(".hero-light-rays");

    const ctx = gsap.context(() => {
      const blackout = blackoutRef.current;
      const brightFlash = brightFlashRef.current;
      if (!blackout || !brightFlash) return;

      gsap.set([blackout, brightFlash], { opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          const currentRays = document.querySelector<HTMLElement>(".hero-light-rays");
          if (currentRays) {
            gsap.set(currentRays, { clearProps: "opacity,filter" });
          }
          completeRef.current();
        },
      });

      if (mode === "to-dark") {
        // LIGHT -> DARK: Smooth, realistic voltage-sag brownout -> Powercut -> Hold -> Soft dark reveal
        tl
          // Gentle brownout sag 1
          .to(blackout, { opacity: 0.42, duration: 0.2, ease: "sine.inOut" })
          .to(blackout, { opacity: 0.1, duration: 0.16, ease: "sine.out" })

          // Deeper brownout sag 2
          .to(blackout, { opacity: 0.72, duration: 0.22, ease: "sine.inOut" })
          .to(blackout, { opacity: 0.3, duration: 0.16, ease: "sine.out" })

          // Smooth weighted power-down into full blackout
          .to(blackout, { opacity: 0.96, duration: 0.4, ease: "power2.inOut" })

          // Realistic blackout pause & switch to Dark Theme behind the veil
          .call(() => applyThemeRef.current(), undefined, "+=0.14")
          .to({}, { duration: 0.24 })

          // Softly lift blackout to reveal Dark Theme & let existing LightRays blink on
          .call(() => {
            const mountedRays = document.querySelector<HTMLElement>(".hero-light-rays");
            if (mountedRays) {
              gsap
                .timeline()
                .fromTo(mountedRays, { opacity: 0 }, { opacity: 0.85, duration: 0.18, ease: "sine.out" })
                .to(mountedRays, { opacity: 0.2, duration: 0.14, ease: "sine.inOut" })
                .to(mountedRays, { opacity: 1, duration: 0.38, ease: "power2.out" });
            }
          })
          .to(blackout, { opacity: 0, duration: 0.65, ease: "power2.out" });
      } else {
        // DARK -> LIGHT: Blink ONLY the existing Hero LightRays -> Smooth bright illumination -> Light theme reveal
        if (existingRays) {
          tl
            // Existing LightRays blink 1
            .to(existingRays, { opacity: 0.14, duration: 0.14, ease: "sine.inOut" })
            .to(existingRays, { opacity: 1, filter: "brightness(1.35)", duration: 0.16, ease: "sine.out" })
            // Brief realistic ignition pause
            .to({}, { duration: 0.12 })
            // Existing LightRays blink 2 (stronger flare before bright wash)
            .to(existingRays, { opacity: 0.1, filter: "brightness(1)", duration: 0.14, ease: "sine.inOut" })
            .to(existingRays, { opacity: 1, filter: "brightness(1.7)", duration: 0.22, ease: "power2.out" });
        } else {
          tl.to({}, { duration: 0.35 });
        }

        tl
          // Smooth bright white illumination wash (no extra blue glow)
          .to(brightFlash, { opacity: 0.96, duration: 0.42, ease: "power2.inOut" }, "-=0.06")

          // Brief hold in brightness while Light Theme applies cleanly underneath
          .call(() => applyThemeRef.current(), undefined, "+=0.1")
          .to({}, { duration: 0.2 })

          // Smoothly dissolve bright wash into the Light Theme
          .to(brightFlash, { opacity: 0, duration: 0.65, ease: "power2.out" });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [mode]);

  if (!mode || typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
    >
      {/* Smooth Powercut Veil (Light -> Dark) */}
      <div
        ref={blackoutRef}
        className="absolute inset-0 opacity-0 will-change-[opacity]"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(8,10,16,0.92) 0%, rgba(3,4,8,0.98) 70%, #010204 100%)",
          backdropFilter: "brightness(0.45)",
        }}
      />

      {/* Clean Bright Illumination Veil (Dark -> Light) */}
      <div
        ref={brightFlashRef}
        className="absolute inset-0 bg-white opacity-0 will-change-[opacity]"
      />
    </div>,
    document.body
  );
}
