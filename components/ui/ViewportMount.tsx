"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { EXPAND_SECTIONS_EVENT } from "@/components/SmoothScroll";

export function ViewportMount({
  children,
  fallbackHeight = "480px",
  rootMargin = "1200px 0px",
}: {
  children: ReactNode;
  fallbackHeight?: string;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const expandNow = () => setMounted(true);
    window.addEventListener(EXPAND_SECTIONS_EVENT, expandNow);

    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return () => window.removeEventListener(EXPAND_SECTIONS_EVENT, expandNow);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);

    return () => {
      window.removeEventListener(EXPAND_SECTIONS_EVENT, expandNow);
      observer.disconnect();
    };
  }, [mounted, rootMargin]);

  if (mounted) return <>{children}</>;
  return <div ref={ref} style={{ minHeight: fallbackHeight }} aria-hidden="true" />;
}
