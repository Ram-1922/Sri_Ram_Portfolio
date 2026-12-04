"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function ViewportMount({
  children,
  fallbackHeight = "480px",
  rootMargin = "900px 0px",
}: {
  children: ReactNode;
  fallbackHeight?: string;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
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

    return () => observer.disconnect();
  }, [mounted, rootMargin]);

  if (mounted) return <>{children}</>;
  return <div ref={ref} style={{ minHeight: fallbackHeight }} aria-hidden="true" />;
}
