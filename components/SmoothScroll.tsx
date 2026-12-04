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

export function scrollToWithLenis(target: string | number | HTMLElement, offset = 0) {
  if (typeof window === "undefined") return;
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.15 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else if (typeof target === "string") {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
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

