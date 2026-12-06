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
  const brightFlashRef = useRef<HTMLDivElement>(null);

  const applyThemeRef = useRef(onApplyTheme);
  const completeRef = useRef(onComplete);

  useEffect(() => {
    applyThemeRef.current = onApplyTheme;
    completeRef.current = onComplete;
  }, [onApplyTheme, onComplete]);

  useEffect(() => {
    if (!mode || !rootRef.current) return;

    const existingRays = document.querySelector<HTMLElement>(".hero-light-rays");

    const ctx = gsap.context(() => {
      const brightFlash = brightFlashRef.current;
      if (!brightFlash) return;

      gsap.set(brightFlash, { opacity: 0 });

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
        // LIGHT -> DARK: Exact same bright illumination wash + two-stage LightRays flare as Dark -> Light
        tl
          .to(brightFlash, { opacity: 0.96, duration: 0.42, ease: "power2.inOut" })
          .call(() => applyThemeRef.current(), undefined, "+=0.1")
          .to({}, { duration: 0.2 })
          .call(() => {
            const mountedRays = document.querySelector<HTMLElement>(".hero-light-rays");
            if (mountedRays) {
              gsap
                .timeline({
                  onComplete: () => {
                    gsap.set(mountedRays, { clearProps: "opacity,filter" });
                  },
                })
                .to(mountedRays, { opacity: 0.14, duration: 0.14, ease: "sine.inOut" })
                .to(mountedRays, { opacity: 1, filter: "brightness(1.35)", duration: 0.16, ease: "sine.out" })
                .to({}, { duration: 0.12 })
                .to(mountedRays, { opacity: 0.1, filter: "brightness(1)", duration: 0.14, ease: "sine.inOut" })
                .to(mountedRays, { opacity: 1, filter: "brightness(1.7)", duration: 0.22, ease: "power2.out" });
            }
          })
          .to(brightFlash, { opacity: 0, duration: 0.65, ease: "power2.out" });
      } else {
        // DARK -> LIGHT: Blink existing Hero LightRays -> Smooth bright illumination -> Light theme reveal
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
      {/* Clean Bright Illumination Veil */}
      <div
        ref={brightFlashRef}
        className="absolute inset-0 bg-white opacity-0 will-change-[opacity]"
      />
    </div>,
    document.body
  );
}
