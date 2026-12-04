"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTheme } from "next-themes";
import gsap from "gsap";

interface IntroVideoMorphProps {
  targetId: string;
  onComplete: () => void;
}

type Phase = "playing" | "morphing" | "done";

export const INTRO_COMPLETE_EVENT = "portfolio-intro-complete";

function getRenderedVideoRect(vid: HTMLVideoElement) {
  const elRect = vid.getBoundingClientRect();
  const natW = vid.videoWidth || 1920;
  const natH = vid.videoHeight || 1080;
  const natAspect = natW / natH;
  const elAspect = elRect.width / (elRect.height || 1);
  const objectFit = window.getComputedStyle(vid).objectFit;

  let drawnW = elRect.width;
  let drawnH = elRect.height;

  if (objectFit === "cover") {
    if (elAspect > natAspect) {
      drawnW = elRect.width;
      drawnH = elRect.width / natAspect;
    } else {
      drawnH = elRect.height;
      drawnW = elRect.height * natAspect;
    }
  } else {
    if (elAspect > natAspect) {
      drawnH = elRect.height;
      drawnW = elRect.height * natAspect;
    } else {
      drawnW = elRect.width;
      drawnH = elRect.width / natAspect;
    }
  }

  return {
    left: elRect.left + (elRect.width - drawnW) / 2,
    top: elRect.top + (elRect.height - drawnH) / 2,
    width: drawnW,
    height: drawnH,
  };
}

export function IntroVideoMorph({ targetId, onComplete }: IntroVideoMorphProps) {
  const { resolvedTheme } = useTheme();
  const [phase, setPhase] = useState<Phase>("playing");
  const [portalReady, setPortalReady] = useState(false);
  const [videoSrc, setVideoSrc] = useState("/logo%20intro.mp4");
  const [targetBox, setTargetBox] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    fontSize: string;
    letterSpacing: string;
  } | null>(null);

  const backdropRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const morphTextRef = useRef<HTMLHeadingElement>(null);
  const hasTriggeredMorph = useRef(false);
  const hasRevealedSite = useRef(false);
  const vidMetricsRef = useRef({
    left: 0,
    top: 0,
    width: 1920,
    height: 1080,
  });

  const revealSite = () => {
    if (hasRevealedSite.current) return;
    hasRevealedSite.current = true;
    document.body.style.overflow = "";
    onComplete();
    window.dispatchEvent(new CustomEvent(INTRO_COMPLETE_EVENT));
  };

  const finishImmediately = () => {
    hasTriggeredMorph.current = true;
    revealSite();
    setPhase("done");
  };

  const triggerMorph = () => {
    if (hasTriggeredMorph.current) return;
    hasTriggeredMorph.current = true;

    const vid = videoRef.current;
    const target = document.getElementById(targetId);
    if (!vid || !target) {
      finishImmediately();
      return;
    }

    vid.pause();

    const drawnRect = getRenderedVideoRect(vid);
    const tRect = target.getBoundingClientRect();
    const cs = window.getComputedStyle(target);

    if (tRect.width === 0 || drawnRect.width === 0) {
      finishImmediately();
      return;
    }

    vidMetricsRef.current = drawnRect;

    setTargetBox({
      left: tRect.left,
      top: tRect.top,
      width: tRect.width,
      height: tRect.height,
      fontSize: cs.fontSize,
      letterSpacing: cs.letterSpacing,
    });
    setPhase("morphing");
  };

  // Bypass automatically if opened directly at a deep anchor; lock scroll during intro
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.scrollY > 180) {
      finishImmediately();
      return;
    }

    if (window.innerWidth < 768) {
      setVideoSrc("/logo-intro-mobile.mp4");
    }

    document.body.style.overflow = "hidden";
    setPortalReady(true);

    // Stall guard: if slow network leaves video unbuffered at frame 0 after 1.8s, transition smoothly via morph
    const stallTimer = setTimeout(() => {
      const vid = videoRef.current;
      if (!hasTriggeredMorph.current && (!vid || (vid.currentTime < 0.05 && vid.readyState < 3))) {
        triggerMorph();
      }
    }, 1800);

    // Safety fallback in case video stalls mid-play or autoplay is blocked
    const fallbackTimer = setTimeout(() => {
      if (!hasTriggeredMorph.current) {
        triggerMorph();
      }
    }, 6400);

    // Hard fail-safe guarantee so the curtain can never remain stuck on any device
    const hardDoneTimer = setTimeout(() => {
      finishImmediately();
    }, 8200);

    return () => {
      clearTimeout(stallTimer);
      clearTimeout(fallbackTimer);
      clearTimeout(hardDoneTimer);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!portalReady || phase !== "playing") return;
    const vid = videoRef.current;
    if (vid) {
      vid.muted = true;
      vid.defaultMuted = true;
      vid.setAttribute("muted", "");
      vid.play().catch(() => {
        triggerMorph();
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [portalReady]);

  // FLIP morph from fullscreen video final frame ("Sri Ram M.") into Hero <h1>
  useLayoutEffect(() => {
    if (phase !== "morphing" || !targetBox || !morphTextRef.current) return;

    const el = morphTextRef.current;
    const v = vidMetricsRef.current;
    const isDark = resolvedTheme === "dark";

    // "Sri Ram M." spans ~57% of the 16:9 frame width at 00:04
    const vidNameWidth = v.width * 0.57;
    const startScale = vidNameWidth / targetBox.width;
    const vidCenterX = v.left + v.width * 0.5;
    const vidCenterY = v.top + v.height * 0.51;
    const targetCenterX = targetBox.left + targetBox.width * 0.5;
    const targetCenterY = targetBox.top + targetBox.height * 0.5;

    const dx = vidCenterX - targetCenterX;
    const dy = vidCenterY - targetCenterY;

    const ctx = gsap.context(() => {
      gsap.set(el, {
        x: dx,
        y: dy,
        scale: startScale,
        transformOrigin: "center center",
        color: "#0f172a",
        opacity: 1,
      });

      const tl = gsap.timeline({
        onComplete: () => {
          revealSite();
          requestAnimationFrame(() => {
            setPhase("done");
          });
        },
      });

      // Crossfade the video layer away while the crisp HTML text takes over
      if (videoWrapRef.current) {
        tl.to(
          videoWrapRef.current,
          { opacity: 0, duration: 0.22, ease: "power1.out" },
          0
        );
      }

      // 1. Glide and scale "Sri Ram M." precisely into Hero <h1> while the screen stays pure white
      tl.to(
        el,
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.78,
          ease: "power3.inOut",
        },
        0.04
      );

      // 2. Once synced with Hero <h1>, reveal navbar, Hero section & entire page as backdrop fades
      tl.call(() => {
        revealSite();
      }, [], 0.78);

      if (isDark) {
        tl.to(
          el,
          {
            color: "#ffffff",
            duration: 0.48,
            ease: "power2.out",
          },
          0.78
        );
      }

      if (backdropRef.current) {
        tl.to(
          backdropRef.current,
          {
            opacity: 0,
            duration: 0.56,
            ease: "power2.out",
          },
          0.78
        );
      }
    });

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, targetBox]);

  if (phase === "done") return null;

  if (!portalReady) {
    return (
      <div
        className="intro-ssr-curtain fixed inset-0 z-[9999] bg-[#ffffff] pointer-events-none select-none"
        aria-hidden="true"
      />
    );
  }

  const overlay = (
    <div
      className="fixed inset-0 z-[9999] pointer-events-auto select-none"
      aria-hidden={phase === "morphing"}
    >
      {/* Pure #ffffff backdrop matching the website's white surface */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-[#ffffff]"
      />

      {/* Fullscreen Video Player — normalized brightness/contrast seamlessly merges studio white into #ffffff */}
      <div
        ref={videoWrapRef}
        className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#ffffff]"
      >
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={triggerMorph}
          onTimeUpdate={(e) => {
            const vid = e.currentTarget;
            if (
              vid.duration &&
              vid.currentTime >= vid.duration - 0.14 &&
              !hasTriggeredMorph.current
            ) {
              triggerMorph();
            }
          }}
          onError={finishImmediately}
          style={{
            filter: "brightness(1.08) contrast(1.12)",
            WebkitMaskImage:
              "radial-gradient(ellipse 96% 96% at 50% 50%, #000 72%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 96% 96% at 50% 50%, #000 72%, transparent 100%)",
          }}
          className="w-full h-full object-contain md:object-cover pointer-events-none"
        >
          <track
            kind="captions"
            src="/intro-captions.vtt"
            srcLang="en"
            label="English"
          />
        </video>
      </div>

      {/* Morphing "Sri Ram M." synced pixel-for-pixel into Hero <h1> */}
      {phase === "morphing" && targetBox && (
        <h1
          ref={morphTextRef}
          style={{
            position: "fixed",
            left: targetBox.left,
            top: targetBox.top,
            width: targetBox.width,
            height: targetBox.height,
            fontSize: targetBox.fontSize,
            letterSpacing: targetBox.letterSpacing,
            margin: 0,
          }}
          className="font-heading font-black tracking-tighter leading-tight whitespace-nowrap pointer-events-none z-20"
        >
          <span>Sri Ram </span>
          <span className="text-[#3086f7]">M.</span>
        </h1>
      )}
    </div>
  );

  return createPortal(overlay, document.body);
}
