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

  const revealNavbarAndUnlock = () => {
    if (hasRevealedSite.current) return;
    hasRevealedSite.current = true;
    document.body.style.overflow = "";
    delete document.documentElement.dataset.introActive;
    window.dispatchEvent(new CustomEvent(INTRO_COMPLETE_EVENT));
  };

  const finishImmediately = () => {
    hasTriggeredMorph.current = true;
    revealNavbarAndUnlock();
    onComplete();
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

  // Bypass automatically if opened directly at a deep anchor, slow/data-saver link, or reduced motion; lock scroll during intro
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const isSlowOrSaveData =
      Boolean(conn?.saveData) ||
      conn?.effectiveType === "slow-2g" ||
      conn?.effectiveType === "2g";

    if (window.scrollY > 180 || prefersReduced || isSlowOrSaveData) {
      const skipId = window.requestAnimationFrame(() => finishImmediately());
      return () => window.cancelAnimationFrame(skipId);
    }

    document.body.style.overflow = "hidden";
    document.documentElement.dataset.introActive = "true";

    const mountId = window.requestAnimationFrame(() => {
      if (window.innerWidth < 768) {
        setVideoSrc("/logo-intro-mobile.mp4");
      }
      setPortalReady(true);
    });

    // Stall guard: if slow network leaves video unbuffered at frame 0 after 1.2s, transition smoothly via morph
    const stallTimer = setTimeout(() => {
      const vid = videoRef.current;
      if (!hasTriggeredMorph.current && (!vid || (vid.currentTime < 0.05 && vid.readyState < 2))) {
        triggerMorph();
      }
    }, 1200);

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
      window.cancelAnimationFrame(mountId);
      clearTimeout(stallTimer);
      clearTimeout(fallbackTimer);
      clearTimeout(hardDoneTimer);
      document.body.style.overflow = "";
      delete document.documentElement.dataset.introActive;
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

    // Exact resting pixels measured from logo intro.mp4 final frame (1920x1080 at t=4.9s):
    // bbox=(437,481)-(1502,661) -> width=55.47%, centerX=50.49%, centerY=52.87%
    const vidNameWidth = v.width * 0.5547;
    const startScale = vidNameWidth / targetBox.width;
    const vidCenterX = v.left + v.width * 0.5049;
    const vidCenterY = v.top + v.height * 0.5287;
    const targetCenterX = targetBox.left + targetBox.width * 0.5;
    // Visual glyph center of cap-height text inside leading-none box sits ~0.48 from top
    const targetCenterY = targetBox.top + targetBox.height * 0.48;

    const dx = vidCenterX - targetCenterX;
    const dy = vidCenterY - targetCenterY;

    const ctx = gsap.context(() => {
      gsap.set(el, {
        x: dx,
        y: dy,
        scale: startScale,
        transformOrigin: "center center",
        color: "#1c293a",
        opacity: 0,
      });

      const tl = gsap.timeline({
        onComplete: () => {
          revealNavbarAndUnlock();
          onComplete();
          setPhase("done");
        },
      });

      // Smooth cross-dissolve from video frame into crisp HTML morph heading (no double-text blink)
      tl.to(
        el,
        { opacity: 1, duration: 0.18, ease: "sine.out" },
        0
      );

      if (videoWrapRef.current) {
        tl.to(
          videoWrapRef.current,
          { opacity: 0, duration: 0.24, ease: "sine.inOut" },
          0.02
        );
      }

      // 1. Glide and scale "Sri Ram M." precisely into Hero <h1>
      tl.to(
        el,
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.82,
          ease: "power3.inOut",
        },
        0.04
      );

      // 2. Smoothly reveal navbar, Hero section & entire page as backdrop fades
      tl.call(() => {
        revealNavbarAndUnlock();
      }, [], 0.68);

      tl.to(
        el,
        {
          color: isDark ? "#ffffff" : "#0f172a",
          duration: 0.45,
          ease: "sine.inOut",
        },
        0.58
      );

      if (backdropRef.current) {
        tl.to(
          backdropRef.current,
          {
            opacity: 0,
            duration: 0.52,
            ease: "sine.inOut",
          },
          0.56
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
          disablePictureInPicture
          disableRemotePlayback
          onEnded={triggerMorph}
          onTimeUpdate={(e) => {
            const vid = e.currentTarget;
            if (
              vid.duration &&
              vid.currentTime >= vid.duration - 0.05 &&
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

      {/* Morphing "Sri Ram M." sized & positioned identically to final video frame, then synced smoothly into Hero <h1> */}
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
          className="inline-block font-heading font-black tracking-tight leading-none whitespace-nowrap pointer-events-none z-20"
        >
          <span>Sri Ram </span>
          <span className="text-[#3086f7]">M.</span>
        </h1>
      )}
    </div>
  );

  return createPortal(overlay, document.body);
}
