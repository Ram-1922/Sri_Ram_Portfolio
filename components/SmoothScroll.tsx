"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export const EXPAND_SECTIONS_EVENT = "portfolio-expand-sections";

export function scrollToWithLenis(target: string | number | HTMLElement, offset = 0) {
  if (typeof window === "undefined") return;

  const isHashTarget = typeof target === "string" && target.startsWith("#");
  if (isHashTarget) {
    window.dispatchEvent(new CustomEvent(EXPAND_SECTIONS_EVENT));
  }

  const performScroll = () => {
    const lenis = window.__lenis;
    if (lenis) {
      if (isHashTarget) {
        ScrollTrigger.refresh();
      }
      lenis.scrollTo(target, {
        offset,
        duration: 1.15,
        onComplete: () => {
          if (!isHashTarget) return;
          const el = document.querySelector(target);
          if (!el) return;
          // Correct final landing if a lazy dynamic chunk (e.g., HologramResume) changed height mid-flight
          const delta = el.getBoundingClientRect().top + offset;
          if (Math.abs(delta) > 16) {
            ScrollTrigger.refresh();
            lenis.scrollTo(el as HTMLElement, { offset, duration: 0.4 });
          }
        },
      });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (typeof target === "string") {
      const el = document.querySelector(target);
      if (!el) return;
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
      window.scrollTo({ top, behavior: "smooth" });
      window.setTimeout(() => {
        const settled = document.querySelector(target);
        if (!settled) return;
        const nextTop = Math.max(0, settled.getBoundingClientRect().top + window.scrollY + offset);
        if (Math.abs(window.scrollY - nextTop) > 20) {
          window.scrollTo({ top: nextTop, behavior: "smooth" });
        }
      }, 650);
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (isHashTarget) {
    requestAnimationFrame(() => requestAnimationFrame(performScroll));
  } else {
    performScroll();
  }
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Use native hardware touch scrolling on mobile/coarse-pointer devices to eliminate Lenis RAF main-thread work
    const isTouchOrMobile =
      window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 1024;
    if (isTouchOrMobile) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Defer one ScrollTrigger refresh to an animation frame after dynamic layouts settle
    const refreshId = window.setTimeout(() => {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, 350);

    return () => {
      window.clearTimeout(refreshId);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, []);

  return <>{children}</>;
}

