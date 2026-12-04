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

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(cardRef.current, {
      rotateX: -relY * tiltStrength * 2,
      rotateY: relX * tiltStrength * 2,
      y: -5,
      transformPerspective: 1200,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });

    if (sheenRef.current) {
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      sheenRef.current.style.opacity = "1";
      sheenRef.current.style.background = `radial-gradient(420px circle at ${px}% ${py}%, ${sheenColor}, transparent 65%)`;
    }
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    const base = getBaseSlant();
    gsap.to(cardRef.current, {
      rotateX: base.rotateX,
      rotateY: base.rotateY,
      y: 0,
      transformPerspective: 1200,
      duration: 0.6,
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
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn("ios-3d-card will-change-transform", slantClass, className)}
        {...props}
      >
        {/* Modern Architectural Micro-Dot Matrix */}
        <div aria-hidden="true" className="ios-modern-dots" />
        {/* Modern Top-Edge Specular Beam */}
        <div aria-hidden="true" className="ios-top-beam" />
        {/* Modern Slanted Light Sweep */}
        <div aria-hidden="true" className="ios-slant-sweep" />
        {/* Dynamic iOS Specular Sheen Layer */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 z-[2]"
        />
        {children}
      </div>
    </div>
  );
}
