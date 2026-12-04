"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface IosCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  tiltStrength?: number;
  sheenColor?: string;
  slantDirection?: "left" | "right" | "none";
  scrollSlant?: boolean;
}

export function IosCard({
  children,
  className,
  tiltStrength = 3.5,
  sheenColor = "rgba(255, 255, 255, 0.12)",
  slantDirection = "left",
  scrollSlant = true,
  ...props
}: IosCardProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<{
    rx: gsap.QuickToFunc;
    ry: gsap.QuickToFunc;
  } | null>(null);
  const rafRef = useRef<number | null>(null);
  const pointerPosRef = useRef({ x: 0, y: 0 });

  const getBaseSlant = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      return { rotateX: 0, rotateY: 0 };
    }
    if (slantDirection === "left") return { rotateX: 1.6, rotateY: -2.2 };
    if (slantDirection === "right") return { rotateX: 1.6, rotateY: 2.2 };
    return { rotateX: 0, rotateY: 0 };
  };

  // Scroll-synced 3D slanting entrance on the outer perspective wrapper (desktop/tablet only)
  useGSAP(
    () => {
      if (!scrollSlant || !outerRef.current || (typeof window !== "undefined" && window.innerWidth < 768)) return;

      const skewStart = slantDirection === "right" ? -1.4 : slantDirection === "left" ? 1.4 : 0;
      gsap.fromTo(
        outerRef.current,
        { rotateX: 6, skewY: skewStart, y: 18 },
        {
          rotateX: 0,
          skewY: 0,
          y: 0,
          ease: "power2.out",
          transformPerspective: 1200,
          scrollTrigger: {
            trigger: outerRef.current,
            start: "top 92%",
            end: "top 48%",
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        }
      );
    },
    { scope: outerRef, dependencies: [scrollSlant, slantDirection] }
  );

  // Initialize reusable GSAP quickTo setters on card mount (avoids allocating tweens per mousemove frame)
  useGSAP(
    () => {
      if (!cardRef.current || (typeof window !== "undefined" && window.innerWidth < 768)) return;
      tiltRef.current = {
        rx: gsap.quickTo(cardRef.current, "rotateX", { duration: 0.35, ease: "power2.out" }),
        ry: gsap.quickTo(cardRef.current, "rotateY", { duration: 0.35, ease: "power2.out" }),
      };
      return () => {
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      };
    },
    { scope: cardRef }
  );

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    gsap.to(cardRef.current, {
      y: -5,
      transformPerspective: 1200,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "1";
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    pointerPosRef.current.x = e.clientX;
    pointerPosRef.current.y = e.clientY;
    if (rafRef.current !== null) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();

      const localX = pointerPosRef.current.x - rect.left;
      const localY = pointerPosRef.current.y - rect.top;
      const relX = localX / rect.width - 0.5;
      const relY = localY / rect.height - 0.5;

      if (tiltRef.current) {
        tiltRef.current.rx(-relY * tiltStrength * 2);
        tiltRef.current.ry(relX * tiltStrength * 2);
      }

      if (sheenRef.current) {
        sheenRef.current.style.transform = `translate3d(${localX}px, ${localY}px, 0) translate(-50%, -50%)`;
      }
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!cardRef.current) return;
    const base = getBaseSlant();
    gsap.to(cardRef.current, {
      rotateX: base.rotateX,
      rotateY: base.rotateY,
      y: 0,
      transformPerspective: 1200,
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  const slantClass =
    slantDirection === "left"
      ? "ios-slant-left"
      : slantDirection === "right"
        ? "ios-slant-right"
        : "";

  return (
    <div ref={outerRef} className="w-full h-full will-change-transform">
      <div
        ref={cardRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn("ios-3d-card will-change-transform", slantClass, className)}
        {...props}
      >
        {/* Modern Architectural Micro-Dot Matrix */}
        <div aria-hidden="true" className="ios-modern-dots" />
        {/* Modern Top-Edge Specular Rim Beam */}
        <div aria-hidden="true" className="ios-top-beam" />
        {/* Modern Slanted Light Sweep */}
        <div aria-hidden="true" className="ios-slant-sweep" />
        {/* GPU-composited Dynamic iOS Specular Sheen Layer */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${sheenColor} 0%, transparent 65%)`,
          }}
          className="pointer-events-none absolute top-0 left-0 w-[640px] h-[640px] rounded-full opacity-0 transition-opacity duration-300 z-[2] will-change-transform"
        />
        {children}
      </div>
    </div>
  );
}
