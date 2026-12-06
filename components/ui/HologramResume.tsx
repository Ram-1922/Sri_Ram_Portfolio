"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { Download, FastForward, Terminal } from "lucide-react";
import { IosCard } from "@/components/ui/IosCard";

const LightRays = dynamic(() => import("@/components/ui/LightRays"), { ssr: false });

/* ------------------------------------------------------------------ */
/* Design tokens – resume paper colours                               */
/* ------------------------------------------------------------------ */
const RESUME_BLUE = "#1e3a8a";
const RESUME_INK = "#111111";
const PAPER_W = 794;

/* ------------------------------------------------------------------ */
/* Typing machinery                                                    */
/* ------------------------------------------------------------------ */
const CursorCtx = createContext(0);

function T({ text, start, pre }: { text: string; start: number; pre: number }) {
  const cursor = useContext(CursorCtx);
  const n = Math.max(0, Math.min(text.length, cursor - start));
  const caret = cursor >= start - pre && cursor < start + text.length;
  return (
    <>
      {text.slice(0, n)}
      {caret && <span className="hr-caret" aria-hidden="true" />}
      {n < text.length && <span className="rp-ghost">{text.slice(n)}</span>}
    </>
  );
}

function Gate({
  at,
  as: Tag = "div",
  className,
  children,
}: {
  at: number;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  const cursor = useContext(CursorCtx);
  return <Tag className={`${className ?? ""}${cursor >= at ? " on" : ""}`}>{children}</Tag>;
}

/* ------------------------------------------------------------------ */
/* Exact Resume Content                                                */
/* ------------------------------------------------------------------ */
function buildResume() {
  let pos = 0;

  const t = (text: string, pre = 0) => {
    pos += pre;
    const start = pos;
    pos += text.length;
    return <T key={start} text={text} start={start} pre={pre} />;
  };

  const Kv = (label: string, value: string, href?: string, pre = 0) => {
    const l = t(label, pre);
    const v = t(value);
    return (
      <span className="rp-kv">
        <b>{l}</b>{" "}
        {href ? (
          <a
            href={href}
            aria-label={`${label.replace(/:\s*$/, "")}: ${value}`}
            target="_blank"
            rel="noreferrer"
          >
            {v}
          </a>
        ) : (
          v
        )}
      </span>
    );
  };

  const H = (title: string) => {
    const at = pos + 10;
    return (
      <Gate at={at} className="rp-h">
        {t(title, 10)}
      </Gate>
    );
  };

  const Bul = (text: string) => {
    const at = pos + 4;
    return (
      <Gate as="li" at={at} className="rp-li">
        {t(text, 4)}
      </Gate>
    );
  };

  const node = (
    <>
      {/* ---------- Header ---------- */}
      <div className="rp-name">
        {t("Sri Ram ")}
        <span style={{ color: RESUME_BLUE }}>{t("M")}</span>
      </div>
      <div className="rp-contact">
        {Kv("Phone:", "+91 7558105166", undefined, 6)}
        {Kv("Email:", "sriramnurugan1906@gmail.com", "mailto:sriramnurugan1906@gmail.com")}
        {Kv("Location:", "Coimbatore")}
      </div>
      <div className="rp-contact">
        {Kv("GitHub:", "github.com/Ram-1932", "https://github.com/Ram-1932", 4)}
        {Kv("LinkedIn:", "linkedin.com/in/ram2219", "https://linkedin.com/in/ram2219")}
        {Kv("Portfolio:", "sri-ram-m-portfolio.vercel.app", "https://sri-ram-m-portfolio.vercel.app")}
      </div>

      {/* ---------- Summary ---------- */}
      {H("Summary")}
      <p className="rp-p">
        {t(
          "Computer Science Engineering student with hands-on experience in full-stack development using Python, JavaScript, and React.js. Skilled in REST API design, database management, and writing clean, efficient code grounded in Data Structures & Algorithms and Object-Oriented Programming fundamentals. Looking for Software Development Intern role to apply and grow these skills in a professional engineering team.",
          3
        )}
      </p>

      {/* ---------- Education ---------- */}
      {H("Education")}
      <div className="rp-row">
        <b>{t("Coimbatore Institute of Engineering and Technology", 3)}</b>
        <b className="rp-date">{t("2023 – Present")}</b>
      </div>
      <div className="rp-row">
        <span>{t("B.E. Computer Science Engineering | CGPA: 8.43/10.0 | Expected Graduation: 2027", 2)}</span>
        <span>{t("Coimbatore, Tamil Nadu")}</span>
      </div>
      <div className="rp-row rp-gap">
        <b>{t("Vidya Vikasini Matric Higher Secondary School", 4)}</b>
        <b className="rp-date">{t("2021 – 2023")}</b>
      </div>
      <div className="rp-row">
        <span>{t("Higher Secondary Education | Percentage: 79.16%", 2)}</span>
        <span>{t("Coimbatore, Tamil Nadu")}</span>
      </div>
      <div className="rp-row">
        <span>{t("Secondary Education | Percentage: 80%", 2)}</span>
      </div>

      {/* ---------- Skills ---------- */}
      {H("Skills")}
      <div className="rp-skill">{Kv("Languages:", "Python, JavaScript", undefined, 3)}</div>
      <div className="rp-skill">{Kv("Web & Backend:", "HTML5, CSS3, React.js, Tailwind CSS, REST APIs, FastAPI", undefined, 2)}</div>
      <div className="rp-skill">{Kv("Databases:", "MySQL", undefined, 2)}</div>
      <div className="rp-skill">{Kv("Tools:", "Git, GitHub, Visual Studio Code", undefined, 2)}</div>
      <div className="rp-skill">{Kv("Core CS:", "Object-Oriented Programming (OOP), Database Management Systems (DBMS)", undefined, 2)}</div>
      <div className="rp-skill">{Kv("Soft Skills:", "Problem Solving, Creative Thinking, Team Collaboration", undefined, 2)}</div>

      {/* ---------- Work Experience ---------- */}
      {H("Work Experience")}
      <div className="rp-row">
        <span>
          <b>{t("Full Stack Engineer Intern – SynecX AI Labs", 3)}</b> {t("Oct 2026 – Present")}
        </span>
        <span>{t("Coimbatore, Tamil Nadu")}</span>
      </div>
      <ul className="rp-ul">
        {Bul(
          "Built full-stack features for an invoice-scanning automation platform serving finance and logistics, using Next.js and TypeScript, reducing manual invoice data entry by 90%."
        )}
        {Bul(
          "Developed secure APIs and workflows for processing logistics invoices, applying input validation and vulnerability testing to keep data protected."
        )}
      </ul>

      {/* ---------- Projects ---------- */}
      {H("Projects")}
      <div className="rp-proj">
        <b>{t("Stocx – AI-Powered Retail & Business Management System", 3)}</b>
      </div>
      <ul className="rp-ul">
        {Bul("Built a retail ERP application that supports inventory, sales, customer, expense, and financial workflows.")}
        {Bul("Implemented invoice processing with OCR and Gemini, achieving 95% extraction accuracy on 100+ invoices.")}
      </ul>
      <div className="rp-repo">
        {Kv("Repo:", "github.com/Ram-1932/Stocx_AI-Powered-Retail-Business-Management-System", "https://github.com/Ram-1932/Stocx_AI-Powered-Retail-Business-Management-System", 2)}
      </div>

      <div className="rp-proj rp-gap">
        <b>{t("AgentForge — Custom AI Agent Development System", 4)}</b>
      </div>
      <ul className="rp-ul">
        {Bul("Developed an AI agent framework with persistent memory for context-aware interactions and task execution.")}
        {Bul("Integrated 5+ APIs to automate information retrieval, workflow management, and external-tool interactions.")}
      </ul>
      <div className="rp-repo">
        {Kv("Repo:", "github.com/Ram-1932/Multi-Agent-Development-Orchestration-Platform", "https://github.com/Ram-1932/Multi-Agent-Development-Orchestration-Platform", 2)}
      </div>

      <div className="rp-proj rp-gap">
        <b>{t("PRISM – AI-Powered Frontend Assessment Platform", 4)}</b>
      </div>
      <ul className="rp-ul">
        {Bul("Built an automated frontend assessment platform using Puppeteer to evaluate user-interface components.")}
        {Bul("Automated component scoring and review workflows on 100+ UI components, reducing manual effort by 80%.")}
      </ul>
      <div className="rp-repo">
        {Kv("Repo:", "github.com/Ram-1932/Anuypo_PRISM", "https://github.com/Ram-1932/Anuypo_PRISM", 2)}
      </div>

      {/* ---------- Achievements ---------- */}
      {H("Achievements")}
      <ul className="rp-ul">
        {Bul("The Top Innovative Idea at the TECHNOVIBES Hackathon for developing FoodLink.")}
        {Bul("Runner-Up – 24-Hour National Hackathon.")}
      </ul>
    </>
  );

  return { node, total: pos };
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */
type Props = {
  speed?: number;
  startDelay?: number;
  className?: string;
  heading?: ReactNode;
};

const GLASS_PAD_X = 16;

export default function HologramResume({ speed = 420, startDelay = 950, className, heading }: Props) {
  const { node, total } = useMemo(() => buildResume(), []);

  const [inView, setInView] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [scale, setScale] = useState(1);
  const [paperH, setPaperH] = useState(1123);

  const rafRef = useRef(0);
  const glassRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  /* ---- Start boot + typing only when scrolled into view ---- */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* ---- typing loop ---- */
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rafRef.current = requestAnimationFrame(() => setCursor(total));
      return () => cancelAnimationFrame(rafRef.current);
    }
    let startT: number | null = null;
    let last = -1;
    const tick = (now: number) => {
      if (startT === null) startT = now;
      const elapsed = now - startT - startDelay;
      const c = elapsed <= 0 ? 0 : Math.min(total, Math.floor((elapsed / 1000) * speed));
      if (c !== last) {
        last = c;
        setCursor(c);
      }
      if (c < total) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, total, speed, startDelay]);

  const skip = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setCursor(total);
  }, [total]);

  /* ---- fit the A4 paper into whatever width we have ---- */
  useEffect(() => {
    const glass = glassRef.current;
    const paper = paperRef.current;
    if (!glass || !paper) return;
    const measure = () => {
      const avail = glass.clientWidth - GLASS_PAD_X * 2;
      setScale(Math.min(1, avail / PAPER_W));
      setPaperH(paper.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(glass);
    ro.observe(paper);
    return () => ro.disconnect();
  }, []);

  /* ---- GSAP smooth 3D pointer tilt ---- */
  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;
    gsap.set(el, { transformPerspective: 1600, rotateX: 0, rotateY: 0 });
    return () => {
      gsap.killTweensOf(el);
    };
  }, []);

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const tiltEl = tiltRef.current;
    if (!tiltEl || e.pointerType === "touch") return;
    const r = target.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(tiltEl, {
      rotateY: x * 5.5,
      rotateX: -y * 4,
      transformPerspective: 1600,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const onLeave = () => {
    const tiltEl = tiltRef.current;
    if (!tiltEl) return;
    gsap.to(tiltEl, {
      rotateY: 0,
      rotateX: 0,
      transformPerspective: 1600,
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const pct = Math.round((cursor / total) * 100);
  const done = cursor >= total;

  return (
    <div
      ref={stageRef}
      className={`hr-stage ${inView ? "hr-active" : "hr-idle"} ${className ?? ""}`}
      style={{ "--rp-blue": RESUME_BLUE, "--rp-ink": RESUME_INK } as CSSProperties}
    >
      <style>{CSS}</style>

      <div className="hr-sidebar">
        {heading && <div className="hr-heading">{heading}</div>}

        {/* Left (on desktop): Projection Console & 3D Keycap Controls */}
        <div className="hr-console-track">
          <div className="hr-right">
            <IosCard
              tiltStrength={1.6}
              slantDirection="left"
              scrollSlant={false}
              className="w-full rounded-[1.75rem] p-6 sm:p-7 flex flex-col gap-5 font-mono relative z-10"
            >
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 pb-3 relative z-10">
                <span className="text-xs font-bold tracking-widest text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                  HOLO CONSOLE
                </span>
                <span className="text-[11px] font-bold tracking-wider text-blue-700 dark:text-sky-400">
                  {done ? "SYNC 100%" : `STREAM ${pct}%`}
                </span>
              </div>

              <div className="space-y-2 relative z-10">
                <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-800 via-blue-500 to-sky-400 transition-all duration-150"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Live holographic A4 resume feed. Fast-forward the stream or download a verified PDF copy.
                </p>
              </div>

              <div className="hr-btns relative z-10">
                <button
                  type="button"
                  className={`keycap-btn w-full flex items-center justify-center gap-2.5 px-4 py-2.5 font-mono text-xs font-bold ${
                    done ? "keycap-muted opacity-60 cursor-default" : "keycap-sky"
                  }`}
                  onClick={skip}
                  disabled={done}
                >
                  <FastForward className="w-3.5 h-3.5" />
                  Skip typing
                </button>
                <a
                  href="/Sri_Ram_M.pdf"
                  download
                  className="keycap-btn keycap-primary w-full flex items-center justify-center gap-2.5 px-5 py-2.5 font-mono text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5 text-blue-400 dark:text-blue-600" />
                  Download Resume
                </a>
              </div>
            </IosCard>
          </div>
        </div>
      </div>

      {/* Right (on desktop, top-aligned right of Contact Me heading): Hologram Projection + Emitter Base */}
      <div className="hr-left" onPointerMove={onMove} onPointerLeave={onLeave}>
        {/* subtle perspective grid floor & floating blue motes */}
        <div className="hr-grid" aria-hidden="true" />
        <div className="hr-motes" aria-hidden="true">
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="hr-p"
              style={{
                left: `${(i * 37 + 11) % 100}%`,
                width: 1 + (i % 3),
                height: 1 + (i % 3),
                animationDelay: `${(i * 0.7) % 7}s`,
                animationDuration: `${7 + (i % 5) * 1.5}s`,
              }}
            />
          ))}
        </div>

        <div className="hr-float">
          <div className="hr-tilt" ref={tiltRef}>
            <div className="hr-glass" ref={glassRef}>
              <div className="hr-glass-noise" aria-hidden="true" />
              <i className="hr-c hr-c-tl" />
              <i className="hr-c hr-c-tr" />
              <i className="hr-c hr-c-bl" />
              <i className="hr-c hr-c-br" />
              <span className="hr-tag hr-tag-tl">holo-display · resume.dat</span>
              <span className="hr-tag hr-tag-tr">{done ? "projection stable" : `rendering ${pct}%`}</span>
              <span className="hr-tag hr-tag-bl">sri ram m</span>
              <span className="hr-tag hr-tag-br">{done ? "● online" : "● receiving"}</span>

              <div
                className="hr-screen"
                style={{ width: PAPER_W * scale, height: paperH * scale }}
                role="document"
                aria-label="Resume of Sri Ram M"
              >
                <CursorCtx.Provider value={cursor}>
                  <div
                    ref={paperRef}
                    className="rp"
                    style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
                  >
                    {node}
                  </div>
                </CursorCtx.Provider>
                <div className="hr-mesh" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* projector */}
        <div className="hr-base" aria-hidden="true">
          <div className="hr-cone">
            <div className="hr-cone-rays">
              {inView && (
                <LightRays
                  raysOrigin="bottom-center"
                  raysColor="#60a5fa"
                  raysSpeed={1.2}
                  lightSpread={1.15}
                  rayLength={2.8}
                  pulsating={true}
                  fadeDistance={1.0}
                  saturation={1.45}
                  followMouse={false}
                  noiseAmount={0.05}
                  distortion={0.14}
                />
              )}
            </div>
            <div className="hr-cone-beams" />
            <div className="hr-cone-waves" />
          </div>
          <div className="hr-lens-glow" />
          <div className="hr-ring-plane">
            <div className="hr-ring hr-ring-1" />
            <div className="hr-ring hr-ring-2" />
            <div className="hr-ring hr-ring-3" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Styles – Harmonized with Portfolio Sky/Blue + Light & Dark Themes  */
/* ------------------------------------------------------------------ */
const CSS = `
.hr-stage{
  position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;width:100%;
  padding:0;overflow:visible;isolation:isolate;
}
.hr-sidebar{
  display:contents;
}
.hr-console-track{
  display:contents;
}
.hr-heading{
  order:1;width:100%;position:relative;z-index:2;
}
.hr-left{
  order:2;position:relative;display:flex;flex-direction:column;align-items:center;width:100%;max-width:680px;flex-shrink:0;
  font-family:var(--font-mono),ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
}
.hr-right{
  order:3;width:100%;max-width:440px;position:relative;z-index:2;
  font-family:var(--font-mono),ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
}
@media (min-width:960px){
  .hr-stage{
    display:grid;
    grid-template-columns:minmax(270px,340px) minmax(0,1fr);
    align-items:start;
    gap:24px 36px;
  }
  .hr-sidebar{
    display:flex;
    flex-direction:column;
    grid-column:1;
    grid-row:1;
    align-self:stretch;
    height:100%;
    padding-bottom:136px;
    width:100%;
    position:relative;
    z-index:10;
  }
  .hr-console-track{
    display:block;
    flex:1 1 auto;
    min-height:0;
  }
  .hr-heading{order:0}
  .hr-right{
    order:0;
    max-width:none;
    margin-top:24px;
    position:sticky;
    top:8rem;
    z-index:10;
  }
  .hr-left{order:0;grid-column:2;grid-row:1;justify-self:end;max-width:690px}
}
@media (min-width:1280px){
  .hr-stage{
    grid-template-columns:minmax(290px,370px) minmax(0,1fr);
    gap:28px 48px;
  }
  .hr-right{margin-top:32px}
  .hr-left{max-width:720px}
}

.hr-idle .hr-glass,
.hr-idle .hr-screen{
  opacity:0;
  animation:none!important;
}

/* ---------- backdrop ---------- */
.hr-grid{
  position:absolute;left:-8%;right:-8%;bottom:8px;height:42%;z-index:-1;pointer-events:none;overflow:hidden;
  transform:perspective(520px) rotateX(64deg);transform-origin:50% 100%;
  -webkit-mask-image:radial-gradient(ellipse 70% 80% at 50% 90%,#000 10%,transparent 85%);
  mask-image:radial-gradient(ellipse 70% 80% at 50% 90%,#000 10%,transparent 85%);
}
.hr-grid::before{
  content:"";position:absolute;left:0;right:0;top:-48px;bottom:0;
  background-image:linear-gradient(rgba(59,130,246,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,.16) 1px,transparent 1px);
  background-size:48px 48px;
  will-change:transform;
  animation:hr-grid 4s linear infinite;
}
.dark .hr-grid::before{
  background-image:linear-gradient(rgba(96,165,250,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(96,165,250,.22) 1px,transparent 1px);
}
.hr-motes{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.hr-p{position:absolute;bottom:24px;border-radius:50%;background:#60a5fa;box-shadow:0 0 8px #38bdf8;opacity:0;animation:hr-rise linear infinite}

/* ---------- slab ---------- */
.hr-float{width:100%;animation:hr-float 7s ease-in-out infinite;position:relative;z-index:2}
.hr-tilt{transform:perspective(1600px);will-change:transform}

.hr-glass{
  position:relative;padding:24px ${GLASS_PAD_X}px;border-radius:18px;
  background:linear-gradient(135deg,rgba(255,255,255,.82),rgba(239,246,255,.65) 45%,rgba(224,242,254,.76));
  border:1.5px solid rgba(59,130,246,.48);
  -webkit-backdrop-filter:blur(12px) saturate(1.4);backdrop-filter:blur(12px) saturate(1.4);
  box-shadow:
    0 18px 46px rgba(15,23,42,.12),
    0 0 32px rgba(59,130,246,.18),
    inset 0 0 0 5px rgba(59,130,246,.06),
    inset 0 2px 0 rgba(255,255,255,.95),
    inset 0 -3px 0 rgba(59,130,246,.22);
}
.hr-active .hr-glass{
  animation:hr-boot .85s cubic-bezier(.2,.8,.2,1) both, hr-flicker 11s infinite 3s;
}
.dark .hr-glass{
  background:linear-gradient(135deg,rgba(96,165,250,.18),rgba(12,16,28,.72) 40%,rgba(8,10,16,.8) 70%,rgba(56,189,248,.16));
  border:1.5px solid rgba(125,211,252,.65);
  box-shadow:
    0 0 0 1px rgba(0,0,0,.65),
    0 0 24px rgba(56,189,248,.36),
    0 0 72px rgba(59,130,246,.22),
    0 40px 100px rgba(0,0,0,.85),
    inset 0 0 0 5px rgba(96,165,250,.08),
    inset 0 0 32px rgba(56,189,248,.22),
    inset 0 2px 0 rgba(224,242,254,.45),
    inset 0 -3px 0 rgba(37,99,235,.4);
}
.hr-glass::before{
  content:"";position:absolute;inset:8px;border-radius:12px;pointer-events:none;
  border:1px solid rgba(59,130,246,.22);box-shadow:inset 0 0 12px rgba(59,130,246,.12);
}
.dark .hr-glass::before{
  border:1px solid rgba(147,197,253,.32);box-shadow:inset 0 0 14px rgba(56,189,248,.25),0 0 10px rgba(59,130,246,.18);
}
.hr-glass::after{
  content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:4;
  background:linear-gradient(112deg,transparent 26%,rgba(255,255,255,.16) 37%,transparent 46%,transparent 63%,rgba(255,255,255,.08) 71%,transparent 79%);
}

.hr-c{position:absolute;width:24px;height:24px;pointer-events:none;border:0 solid #3b82f6;filter:drop-shadow(0 0 5px rgba(59,130,246,.55));z-index:3}
.dark .hr-c{border-color:#7dd3fc;filter:drop-shadow(0 0 6px #38bdf8)}
.hr-c-tl{top:-7px;left:-7px;border-top-width:2px;border-left-width:2px;border-top-left-radius:8px}
.hr-c-tr{top:-7px;right:-7px;border-top-width:2px;border-right-width:2px;border-top-right-radius:8px}
.hr-c-bl{bottom:-7px;left:-7px;border-bottom-width:2px;border-left-width:2px;border-bottom-left-radius:8px}
.hr-c-br{bottom:-7px;right:-7px;border-bottom-width:2px;border-right-width:2px;border-bottom-right-radius:8px}

.hr-tag{position:absolute;font-size:8.5px;letter-spacing:.14em;color:#2563eb;font-weight:700;white-space:nowrap;z-index:3}
.dark .hr-tag{color:#bae6fd;text-shadow:0 0 8px rgba(56,189,248,.75)}
.hr-tag-tl{top:10px;left:20px}.hr-tag-tr{top:10px;right:20px}
.hr-tag-bl{bottom:10px;left:20px}.hr-tag-br{bottom:10px;right:20px}

/* ---------- the lit screen (white paper) ---------- */
.hr-screen{
  position:relative;z-index:2;margin:0 auto;overflow:hidden;background:#fff;border-radius:4px;
  box-shadow:0 0 0 1px rgba(148,163,184,.35),0 14px 36px rgba(15,23,42,.15);
}
.dark .hr-screen{
  box-shadow:0 0 0 1px #fff,0 0 24px rgba(186,230,253,.55),0 0 60px rgba(56,189,248,.35);
}
.hr-active .hr-screen{
  animation:hr-screen-on 1.1s .35s both;
}
.hr-glass-noise{
  position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:1;opacity:.34;
  background-image:
    radial-gradient(rgba(59,130,246,.32) .8px,transparent .8px),
    url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E");
  background-size:4px 4px,180px 180px;
}
.dark .hr-glass-noise{
  opacity:.42;
  background-image:
    radial-gradient(rgba(125,211,252,.28) .8px,transparent .8px),
    url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
  background-size:4px 4px,180px 180px;
}
.hr-mesh{
  position:absolute;inset:0;pointer-events:none;z-index:2;
  background-image:
    repeating-linear-gradient(0deg,rgba(30,58,138,.035) 0 1px,transparent 1px 4px),
    repeating-linear-gradient(90deg,rgba(30,58,138,.03) 0 1px,transparent 1px 4px),
    url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.065'/%3E%3C/svg%3E");
  background-size:auto,auto,160px 160px;
}

.hr-caret{position:relative;display:inline}
.hr-caret::after{content:"";position:absolute;left:1px;top:.12em;width:.5em;height:1.05em;background:#1e3a8a;box-shadow:0 0 8px #3b82f6,0 0 14px rgba(59,130,246,.45)}
.rp-ghost{visibility:hidden}

/* ---------- exact resume paper ---------- */
.rp{
  width:${PAPER_W}px;min-height:1123px;box-sizing:border-box;padding:36px 44px 40px;background:#fff;color:var(--rp-ink);
  font-family:Arial,"Helvetica Neue",Helvetica,sans-serif;font-size:12.2px;line-height:1.42;text-align:left;
}
.rp b{font-weight:700}
.rp a{color:inherit;text-decoration:none}
.rp a:hover{text-decoration:underline;color:var(--rp-blue)}
.rp-name{text-align:center;font-size:31px;font-weight:700;letter-spacing:.2px;line-height:1.15}
.rp-contact{display:flex;flex-wrap:wrap;justify-content:center;gap:1px 22px;font-size:11.4px;margin-top:5px}
.rp-kv b{color:var(--rp-blue)}
.rp-h{
  color:var(--rp-blue);font-weight:700;font-size:15px;margin:13px 0 6px;padding-bottom:2px;
  border-bottom:1.2px solid transparent;transition:border-color .35s;
}
.rp-h.on{border-bottom-color:var(--rp-blue)}
.rp-p{margin:0}
.rp-row{display:flex;justify-content:space-between;align-items:baseline;gap:14px}
.rp-gap{margin-top:5px}
.rp-skill{margin:0}
.rp-proj{margin-top:1px}
.rp-repo{margin-top:1px}
.rp-ul{list-style:none;margin:1px 0 0;padding:0}
.rp-li{position:relative;padding-left:16px}
.rp-li::before{content:"•";position:absolute;left:5px;opacity:0;transition:opacity .2s}
.rp-li.on::before{opacity:1}

/* ---------- projector base ---------- */
.hr-base{position:relative;width:100%;height:142px;margin-top:-8px;z-index:1;pointer-events:none;overflow:visible}
.hr-cone{
  position:absolute;left:0;right:0;top:-14px;bottom:42px;overflow:hidden;
  clip-path:polygon(0% 0%,100% 0%,59% 100%,41% 100%);
  -webkit-mask-image:linear-gradient(to top,rgba(0,0,0,1) 0%,rgba(0,0,0,.92) 52%,rgba(0,0,0,.45) 84%,transparent 100%);
  mask-image:linear-gradient(to top,rgba(0,0,0,1) 0%,rgba(0,0,0,.92) 52%,rgba(0,0,0,.45) 84%,transparent 100%);
  background:radial-gradient(ellipse 85% 95% at 50% 100%,rgba(56,189,248,.38),rgba(59,130,246,.16) 55%,transparent 92%);
  filter:blur(3px);
  animation:hr-cone 3.2s ease-in-out infinite;
}
.dark .hr-cone{
  background:radial-gradient(ellipse 85% 95% at 50% 100%,rgba(56,189,248,.52),rgba(59,130,246,.22) 55%,transparent 92%);
}
.hr-cone-rays{
  position:absolute;inset:0;filter:blur(4px);opacity:.72;mix-blend-mode:normal;
}
.dark .hr-cone-rays{
  filter:blur(3px);opacity:1;mix-blend-mode:screen;
}
.hr-cone-beams{
  position:absolute;inset:-8% -4% 0;filter:blur(9px);opacity:.85;
  background:
    conic-gradient(
      from 304deg at 50% 100%,
      transparent 0deg,
      rgba(56,189,248,.42) 8deg,
      transparent 16deg,
      rgba(59,130,246,.32) 26deg,
      transparent 35deg,
      rgba(125,211,252,.48) 48deg,
      transparent 58deg,
      rgba(56,189,248,.44) 68deg,
      transparent 78deg,
      rgba(59,130,246,.34) 88deg,
      transparent 98deg,
      rgba(125,211,252,.42) 106deg,
      transparent 114deg
    );
  transform-origin:50% 100%;
  animation:hr-ray-sway 5.5s ease-in-out infinite;
}
.dark .hr-cone-beams{
  opacity:1;filter:blur(10px);
  background:
    conic-gradient(
      from 304deg at 50% 100%,
      transparent 0deg,
      rgba(56,189,248,.52) 8deg,
      transparent 16deg,
      rgba(96,165,250,.42) 26deg,
      transparent 35deg,
      rgba(186,230,253,.62) 48deg,
      transparent 58deg,
      rgba(56,189,248,.52) 68deg,
      transparent 78deg,
      rgba(96,165,250,.42) 88deg,
      transparent 98deg,
      rgba(186,230,253,.52) 106deg,
      transparent 114deg
    );
}
.hr-cone-waves{
  position:absolute;left:0;right:0;top:0;bottom:-72px;filter:blur(6px);
  background-image:repeating-linear-gradient(
    to top,
    transparent 0 18px,
    rgba(56,189,248,.3) 28px,
    rgba(125,211,252,.46) 34px,
    transparent 44px 72px
  );
  background-size:100% 72px;
  will-change:transform;
  animation:hr-beam-rise 2.4s linear infinite;
}
.dark .hr-cone-waves{
  background-image:repeating-linear-gradient(
    to top,
    transparent 0 18px,
    rgba(56,189,248,.42) 28px,
    rgba(186,230,253,.6) 34px,
    transparent 44px 72px
  );
  background-size:100% 72px;
}
.hr-lens-glow{
  position:absolute;left:50%;bottom:24px;width:220px;height:56px;margin-left:-110px;border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(186,230,253,.82) 0%,rgba(56,189,248,.52) 42%,transparent 76%);
  filter:blur(14px);animation:hr-cone 2.8s ease-in-out infinite;
}
.dark .hr-lens-glow{
  background:radial-gradient(ellipse at center,rgba(224,242,254,.9) 0%,rgba(56,189,248,.58) 45%,transparent 76%);
  filter:blur(16px);
}

.hr-ring-plane{
  position:absolute;left:50%;bottom:6px;width:280px;height:280px;
  transform-origin:50% 100%;
  transform:translateX(-50%) perspective(340px) rotateX(68deg);
}
.hr-ring{
  position:absolute;top:50%;left:50%;border-radius:50%;
  box-shadow:0 8px 18px rgba(30,58,138,.35),0 0 16px rgba(59,130,246,.55),inset 0 0 16px rgba(59,130,246,.35);
}
.dark .hr-ring{
  box-shadow:0 10px 22px rgba(2,6,23,.85),0 0 24px rgba(56,189,248,.85),inset 0 0 20px rgba(56,189,248,.55);
}
.hr-ring-1{
  width:270px;height:270px;margin:-135px 0 0 -135px;
  border:2px dashed rgba(59,130,246,.8);
  border-bottom-width:3px;
  animation:hr-orbit 18s linear infinite,hr-ring 3.2s ease-in-out infinite;
}
.dark .hr-ring-1{border-color:rgba(125,211,252,.92)}
.hr-ring-2{
  width:190px;height:190px;margin:-95px 0 0 -95px;
  border:2px solid rgba(56,189,248,.35);
  border-top-color:#38bdf8;border-bottom-color:#3b82f6;
  animation:hr-orbit 12s linear infinite reverse,hr-ring 3.2s ease-in-out infinite .3s;
}
.dark .hr-ring-2{border-top-color:#bae6fd;border-bottom-color:#38bdf8}
.hr-ring-3{
  width:108px;height:108px;margin:-54px 0 0 -54px;
  border:2px dotted rgba(59,130,246,.9);
  background:radial-gradient(circle,rgba(186,230,253,.75) 0%,rgba(56,189,248,.45) 45%,rgba(59,130,246,.15) 70%,transparent 78%);
  animation:hr-orbit 9s linear infinite,hr-ring 2.6s ease-in-out infinite .5s;
}
.dark .hr-ring-3{border-color:rgba(224,242,254,.95);background:radial-gradient(circle,rgba(224,242,254,.82) 0%,rgba(56,189,248,.52) 45%,rgba(59,130,246,.22) 70%,transparent 78%)}

/* ---------- buttons ---------- */
.hr-btns{display:flex;flex-direction:column;gap:14px;padding:6px 0}

/* ---------- motion ---------- */
@keyframes hr-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes hr-boot{
  0%{opacity:0;transform:scale(.6,.01);filter:brightness(3)}
  35%{opacity:1;transform:scale(1,.01);filter:brightness(2)}
  100%{opacity:1;transform:scale(1,1);filter:brightness(1)}
}
@keyframes hr-screen-on{
  0%{opacity:0;filter:brightness(2.5)}
  30%{opacity:1;filter:brightness(1.3)}
  38%{opacity:.4}
  52%{opacity:1;filter:brightness(1.35)}
  100%{opacity:1;filter:none}
}
@keyframes hr-flicker{0%,90%,100%{opacity:1}91%{opacity:.88}92%{opacity:1}95%{opacity:.93}96%{opacity:1}}
@keyframes hr-grid{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,48px,0)}}
@keyframes hr-rise{0%{transform:translateY(0);opacity:0}15%{opacity:.75}100%{transform:translateY(-650px);opacity:0}}
@keyframes hr-cone{0%,100%{opacity:.82}50%{opacity:1}}
@keyframes hr-ring{0%,100%{opacity:.72}50%{opacity:1}}
@keyframes hr-orbit{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes hr-beam-rise{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-72px,0)}}
@keyframes hr-ray-sway{0%,100%{transform:scaleX(.95) skewX(-2deg);opacity:.72}50%{transform:scaleX(1.06) skewX(2deg);opacity:1}}

@media (prefers-reduced-motion:reduce){
  .hr-stage *,.hr-stage *::before,.hr-stage *::after{animation:none!important;transition:none!important}
}
@media (max-width:560px){
  .hr-tag{display:none}
  .hr-glass{padding:18px ${GLASS_PAD_X}px}
  .hr-base{height:112px}
  .hr-ring-plane{transform:translateX(-50%) perspective(340px) rotateX(68deg) scale(0.78)}
}
`;
