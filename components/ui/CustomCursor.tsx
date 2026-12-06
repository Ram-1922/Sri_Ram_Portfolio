"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "pointer" | "keycap" | "text";

function resolveCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";
  if (
    target.closest(
      'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]'
    )
  ) {
    return "text";
  }
  if (target.closest(".keycap-btn, .keycap-card")) {
    return "keycap";
  }
  if (
    target.closest(
      'a, button, select, summary, label[for], [role="button"], [role="option"], [data-cursor="pointer"]'
    )
  ) {
    return "pointer";
  }
  return "default";
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const cursorRef = useRef<HTMLDivElement>(null);
  const handSvgRef = useRef<SVGSVGElement>(null);
  const burstLayerRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>("default");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateSupport = () => {
      const ok = pointerQuery.matches && !motionQuery.matches;
      setEnabled(ok);
      if (!ok) {
        document.documentElement.classList.remove("custom-cursor-active");
      }
    };

    updateSupport();
    pointerQuery.addEventListener("change", updateSupport);
    motionQuery.addEventListener("change", updateSupport);

    return () => {
      pointerQuery.removeEventListener("change", updateSupport);
      motionQuery.removeEventListener("change", updateSupport);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const setPressedDom = (isDown: boolean) => {
      if (handSvgRef.current) {
        handSvgRef.current.dataset.pressed = isDown ? "true" : "false";
      }
    };

    const spawnClickBurst = (x: number, y: number) => {
      const container = burstLayerRef.current;
      if (!container) return;

      const ring = document.createElement("span");
      ring.className = "cursor-click-burst";
      // Anchor at the center pad of the pointing finger
      ring.style.left = `${x}px`;
      ring.style.top = `${y + 3}px`;
      container.appendChild(ring);

      const cleanup = () => ring.remove();
      ring.addEventListener("animationend", cleanup, { once: true });
      window.setTimeout(cleanup, 360);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
        document.documentElement.classList.add("custom-cursor-active");
      }

      const nextMode = resolveCursorMode(e.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      setPressedDom(true);
      spawnClickBurst(e.clientX, e.clientY);
    };

    const onPointerUp = () => {
      setPressedDom(false);
    };

    const onMouseLeaveWindow = (e: MouseEvent) => {
      if (e.relatedTarget === null) {
        visibleRef.current = false;
        setVisible(false);
        setPressedDom(false);
      }
    };

    const onBlur = () => {
      visibleRef.current = false;
      setVisible(false);
      setPressedDom(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseout", onMouseLeaveWindow);
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseout", onMouseLeaveWindow);
      window.removeEventListener("blur", onBlur);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [enabled]);

  if (!enabled) return null;

  const isAction = mode === "pointer" || mode === "keycap";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[10000] pointer-events-none transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Imperative zero-re-render layer for instant click ripples */}
      <div ref={burstLayerRef} className="fixed inset-0 pointer-events-none" />

      <div
        ref={cursorRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        {mode === "text" ? (
          /* Clean terminal I-beam inside text inputs */
          <div className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <div className="w-[2.5px] h-5 rounded-full bg-blue-600 dark:bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.85)]" />
          </div>
        ) : (
          /* Pointing Finger / Tactile Hand Cursor (hotspot anchored at fingertip 10px, 3px) */
          <div className="relative" style={{ transform: "translate(-10px, -3px)" }}>
            <svg
              ref={handSvgRef}
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              data-action={isAction ? "true" : "false"}
              data-pressed="false"
              style={{ transformOrigin: "10px 3px" }}
              className="cursor-hand-svg drop-shadow-[0_3px_8px_rgba(2,6,23,0.35)] dark:drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
            >
              {/* Hand Silhouette */}
              <path
                d="M8.0 16.8V4.5C8.0 2.5 12.2 2.5 12.2 4.5V11.5C12.2 9.8 16.0 9.8 16.0 11.6V12.5C16.0 10.6 19.6 10.6 19.6 12.4V13.4C19.6 11.8 23.0 12.0 23.0 13.8V18.0C23.0 22.0 20.8 25.0 19.5 26.8V28.0H9.5L9.0 25.2C6.8 23.4 4.4 20.0 3.6 17.8C2.9 15.8 5.2 14.2 6.9 15.7L8.0 16.8Z"
                className="fill-white stroke-slate-900 dark:fill-[#f8fafc] dark:stroke-[#090d16]"
                strokeWidth="1.9"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {/* Knuckle / Finger Crease Details */}
              <path
                d="M12.2 11.8V15.4M16.0 12.8V16.0M19.6 13.7V16.6"
                className="stroke-slate-700/75 dark:stroke-slate-700/80"
                strokeWidth="1.45"
                strokeLinecap="round"
              />

              {/* Fingertip Accent Sensor */}
              <path
                d="M9.1 4.9C9.1 4.0 11.1 4.0 11.1 4.9"
                className={`transition-colors duration-150 ${
                  isAction
                    ? "stroke-blue-600 dark:stroke-sky-500"
                    : "stroke-sky-500/70 dark:stroke-sky-500/75"
                }`}
                strokeWidth="1.4"
                strokeLinecap="round"
              />

              {/* Wrist Cuff Accent */}
              <path
                d="M11.2 25.6H17.8"
                className={`transition-colors duration-150 ${
                  isAction
                    ? "stroke-blue-600 dark:stroke-sky-500"
                    : "stroke-slate-400 dark:stroke-slate-500"
                }`}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
