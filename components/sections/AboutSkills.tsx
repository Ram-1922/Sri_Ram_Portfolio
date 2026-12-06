"use client";

import { motion, Variants } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data";
import {
  BrainCircuit,
  Code2,
  Database,
  Sparkles,
  HardDrive,
  Terminal,
  ShieldCheck,
  ScanSearch,
  KeyRound,
  Lock,
  Gauge,
  Cloud,
  Layers,
  Bot,
  PenTool,
  Globe,
} from "lucide-react";
import { MagicContainer, MagicCard } from "@/components/ui/MagicBento";

const ICON_CLS = "w-4 h-4 lg:w-5 lg:h-5 shrink-0";

const GetSkillIcon = ({ name }: { name: string }) => {
  const n = name.toLowerCase();

  // Languages
  if (n === "python") {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <path
          d="M11.9 2C8.9 2 7 3.4 7 5.7v2.6h5v.9H5.6C3.4 9.2 2 10.9 2 13.5c0 2.7 1.4 4.3 3.6 4.3h1.7v-2.4c0-2.1 1.7-3.9 3.9-3.9h4.6c1.5 0 2.7-1.1 2.7-2.6V5.7C18.5 3.4 16.4 2 11.9 2Z"
          fill="#3776AB"
        />
        <path
          d="M12.1 22c3 0 4.9-1.4 4.9-3.7v-2.6h-5v-.9h6.4c2.2 0 3.6-1.7 3.6-4.3 0-2.7-1.4-4.3-3.6-4.3h-1.7v2.4c0 2.1-1.7 3.9-3.9 3.9H8.2c-1.5 0-2.7 1.1-2.7 2.6v3.2C5.5 20.6 7.6 22 12.1 22Z"
          fill="#FFD43B"
        />
        <circle cx="9.2" cy="5.1" r="1" fill="#ffffff" />
        <circle cx="14.8" cy="18.9" r="1" fill="#ffffff" />
      </svg>
    );
  }
  if (n === "java") {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <path
          d="M9.5 17.5c-2.8.8 1.7 2.3 5.3.9.4.3 1 .6 1.5.8-5.4 2.3-12.1-.1-6.8-1.7Zm-.6-2.4c-3.1.9 1.9 2.6 6.4 1.1.4.3.9.5 1.3.7-5.6 1.9-11.8.1-7.7-1.8Z"
          fill="#5382A1"
        />
        <path
          d="M13.3 10.6c1.2 1.4-.3 2.7-.3 2.7s3.1-1.6 1.7-3.6c-1.3-1.9-2.3-2.8 3.1-6-1.1 0-6.2 1.7-4.5 6.9Z"
          fill="#F89820"
        />
        <path
          d="M17.8 19.6c-3.9.8-8.8.7-11.6-.2-1.5.5-.3 1.4 3.5 1.7 4.2.3 10.7-.2 10.8-1.9-.4.2-1.4.3-2.7.4Zm-1.5-6c.9-.6 2.1-.3 2 .7-.1.9-1.1 1.6-2 1.9l.4-.8c.8-.3 1.1-.7 1.1-1.1 0-.4-.5-.5-1.1-.3l-.4-.4Z"
          fill="#5382A1"
        />
      </svg>
    );
  }
  if (n === "c") {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2 20.6 7v10L12 22 3.4 17V7L12 2Z"
          fill="#283593"
        />
        <path
          d="M12 2 20.6 7v10L12 22V2Z"
          fill="#3949AB"
          fillOpacity="0.65"
        />
        <path
          d="M15.4 9.5A4.3 4.3 0 1 0 15.4 14.5"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Tools & AI Integrations
  if (n === "git") {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <path
          d="M21.4 11.1 12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.2a1.5 1.5 0 1 1-1.2-.1V9.3a1.5 1.5 0 0 1-.8-2L8.4 5.2 2.6 11a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.4a1.3 1.3 0 0 0 0-1.8Z"
          fill="#F05032"
        />
      </svg>
    );
  }
  if (n === "github") {
    return (
      <svg
        aria-hidden="true"
        className={`${ICON_CLS} text-slate-900 dark:text-white`}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
      </svg>
    );
  }
  if (n === "vscode") {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <path
          d="M17.2 2.3 2.3 15.3l1.7 1.6 13.2-10.1V2.3Z"
          fill="#0065A9"
        />
        <path
          d="M17.2 21.7 2.3 8.7 4 7.1l13.2 10.1v4.5Z"
          fill="#007ACC"
        />
        <path
          d="M17.2 2.3 21 4.1c.4.2.6.6.6 1v13.8c0 .4-.2.8-.6 1l-3.8 1.8V2.3Z"
          fill="#1F9CF0"
        />
      </svg>
    );
  }
  if (n.includes("cloud")) {
    return <Cloud aria-hidden="true" className="text-sky-500 dark:text-sky-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
  }
  if (n === "ollama") {
    return (
      <svg
        aria-hidden="true"
        className={`${ICON_CLS} text-slate-800 dark:text-slate-100`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M8 7V4.5a1.5 1.5 0 0 1 2.8-.7L12 6l1.2-2.2a1.5 1.5 0 0 1 2.8.7V7c1.8 1 2.5 3.1 2.5 6.2V19a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-5.8C5.5 10.1 6.2 8 8 7Z" />
        <circle cx="9.8" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="14.2" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
        <path d="M10.5 14.5c.8.6 2.2.6 3 0" strokeLinecap="round" />
      </svg>
    );
  }
  if (n === "rag") {
    return <Layers aria-hidden="true" className="text-violet-500 dark:text-violet-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
  }
  if (n.includes("agent") || n.includes("ai") || n.includes("gemini")) {
    return <Bot aria-hidden="true" className="text-blue-500 dark:text-sky-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
  }

  // Frontend & Design
  if (n.includes("react")) {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="1.8">
        <circle cx="12" cy="12" r="2.2" fill="#38BDF8" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
      </svg>
    );
  }
  if (n.includes("tailwind")) {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="#38BDF8">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C13.38 10.85 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.38 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.5 12 7 12Z" />
      </svg>
    );
  }
  if (n.includes("ui/ux")) {
    return <PenTool aria-hidden="true" className="text-pink-500 dark:text-pink-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
  }
  if (n.includes("front-end")) {
    return <Globe aria-hidden="true" className="text-blue-500 dark:text-sky-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
  }
  if (n.includes("html") || n.includes("css")) {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
        <path d="M12 4.3v15.4l5.2-1.4L18.4 4.3H12Z" fill="#EF652A" />
        <path d="M7.5 8h9l-.3 2.2H9.9l.2 2.2h5.8l-.5 4.8L12 18.2l-3.4-1-.2-2.4h2.1l.1 1.2 1.4.4 1.4-.4.2-1.8H8.1L7.5 8Z" fill="#ffffff" />
      </svg>
    );
  }

  // Backend
  if (n.includes("node")) {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2 20.6 7v10L12 22 3.4 17V7L12 2Z"
          fill="#5FA04E"
        />
        <path
          d="M12 6.8v7.6c0 1-.8 1.7-1.9 1.7-.7 0-1.3-.3-1.6-.8"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (n.includes("fastapi")) {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#009688" />
        <path d="m12.8 6-4.8 7h3.8l-.6 5 4.8-7h-3.8l.6-5Z" fill="#ffffff" />
      </svg>
    );
  }

  // Databases
  if (n.includes("mongo")) {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2s-4.5 4.9-4.5 10.2c0 4.3 2.7 7.1 4.5 9.8 1.8-2.7 4.5-5.5 4.5-9.8C16.5 6.9 12 2 12 2Z"
          fill="#47A248"
        />
        <path d="M12 3v18.5" stroke="#B8E986" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (n.includes("redis")) {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <path d="M12 11.5 21.2 15.2 12 18.9 2.8 15.2 12 11.5Z" fill="#991B1B" />
        <path d="M2.8 15.2v2L12 20.9l9.2-3.7v-2L12 18.9l-9.2-3.7Z" fill="#7F1D1D" />
        <path d="M12 7.5 21.2 11.2 12 14.9 2.8 11.2 12 7.5Z" fill="#DC2626" />
        <path d="M2.8 11.2v2L12 16.9l9.2-3.7v-2L12 14.9l-9.2-3.7Z" fill="#B91C1C" />
        <path d="M12 3.2 21.2 6.9 12 10.6 2.8 6.9 12 3.2Z" fill="#FF4438" />
        <path d="M2.8 6.9v2L12 12.6l9.2-3.7v-2L12 10.6 2.8 6.9Z" fill="#DC2626" />
        <circle cx="9.2" cy="6.4" r="1.15" fill="#ffffff" />
        <path d="M14.2 5.6 17.2 6.9l-3 1.3V5.6Z" fill="#ffffff" />
        <path d="M12 7.4 13.8 8.3 12 9.2 10.2 8.3 12 7.4Z" fill="#ffffff" />
        <path d="M12 4.5 13.6 5.2 12 5.9 10.4 5.2 12 4.5Z" fill="#ffffff" />
      </svg>
    );
  }
  if (n.includes("mysql") || n.includes("sql")) {
    return (
      <svg aria-hidden="true" className={ICON_CLS} viewBox="0 0 24 24" fill="none">
        <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#00758F" />
        <path d="M4.5 6v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="#00758F" strokeWidth="1.6" />
        <path d="M4.5 11.5V17c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5.5" stroke="#F29111" strokeWidth="1.6" />
      </svg>
    );
  }

  // Security
  if (n.includes("secure coding")) {
    return <ShieldCheck aria-hidden="true" className="text-emerald-600 dark:text-emerald-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
  }
  if (n.includes("code analysis")) {
    return <ScanSearch aria-hidden="true" className="text-sky-600 dark:text-sky-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
  }
  if (n.includes("authentication")) {
    return <KeyRound aria-hidden="true" className="text-amber-600 dark:text-amber-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
  }
  if (n.includes("api security")) {
    return <Lock aria-hidden="true" className="text-blue-600 dark:text-blue-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
  }
  if (n.includes("rate limiting")) {
    return <Gauge aria-hidden="true" className="text-purple-600 dark:text-purple-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
  }

  return <Terminal aria-hidden="true" className="text-blue-500 dark:text-sky-400 w-4 h-4 lg:w-5 lg:h-5 shrink-0" />;
};

export default function AboutSkills() {
  const { about, skills } = PORTFOLIO_DATA;

  const slideFromTop: Variants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.32, duration: 0.7 } },
  };
  const slideUp: Variants = {
    hidden: { opacity: 0, y: 36 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.32, duration: 0.7 } },
  };

  return (
    <section id="skills" className="py-20 -mb-18 lg:py-32 w-[90%] lg:w-[75%] mx-auto overflow-visible relative">
      <MagicContainer
        className="flex flex-col gap-6 pb-2 relative z-10 overflow-visible"
        enableSpotlight={true}
        glowColor="255, 255, 255"
      >
        {/* ABOUT ME — Full-Width Tactile Keycap Plate */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={slideFromTop}
          className="w-full"
        >
          <MagicCard
            enableStars={false}
            enableTilt={false}
            clickEffect={true}
            className="keycap-card w-full p-6 sm:p-8 lg:px-10 lg:pt-8 lg:pb-10 relative group"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 relative z-10 pointer-events-none">
              <div className="flex items-center gap-3.5">
                <h3 className="text-3xl sm:text-4xl xl:text-5xl font-heading font-black text-slate-900 dark:text-white flex items-center gap-3 leading-tight">
                  <span>
                    {about.heading}
                    <span className="text-blue-500">.</span>
                  </span>{" "}
                  <Sparkles className="text-blue-500 dark:text-sky-400 animate-pulse w-6 h-6 sm:w-8 sm:h-8 shrink-0" />
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <p className="font-mono text-xs sm:text-sm uppercase tracking-wider font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">
                  {"// ABOUT_ME.md"}
                </p>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400 shadow-sm" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400 shadow-sm" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400 shadow-sm" />
                </div>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4 select-text font-handwriting text-lg sm:text-xl xl:text-[1.45rem] text-slate-700 dark:text-gray-200 font-medium leading-[1.5] tracking-[0.01em] relative z-10 pointer-events-none">
              {about.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </MagicCard>
        </motion.div>

        {/* SKILLS — 3-Column Tactile 3D Keyboard Keycap Rows (Zero Internal Gaps) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {/* Row 1: Compact Keycaps (2-3 items each) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={slideUp}
            className="w-full h-full"
          >
            <SkillBox
              title="Languages"
              tag="// WORKFLOW"
              icon={<Terminal className="w-5 h-5 lg:w-6 lg:h-6" />}
              items={skills.tools}
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={slideUp}
            className="w-full h-full"
          >
            <SkillBox
              title="Backend Systems"
              tag="// SERVER"
              icon={<HardDrive className="w-5 h-5 lg:w-6 lg:h-6" />}
              items={skills.backend}
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={slideUp}
            className="w-full h-full"
          >
            <SkillBox
              title="Databases"
              tag="// DBMS"
              icon={<Database className="w-5 h-5 lg:w-6 lg:h-6" />}
              items={skills.dbms}
            />
          </motion.div>

          {/* Row 2: Rich Keycaps (5-7 items each) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={slideUp}
            className="w-full h-full"
          >
            <SkillBox
              title="Frontend & Design"
              tag="// UI_UX"
              icon={<Code2 className="w-5 h-5 lg:w-6 lg:h-6" />}
              items={skills.frontend}
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={slideUp}
            className="w-full h-full"
          >
            <SkillBox
              title="Tools & AI Integrations"
              tag="// ML_MODELS"
              icon={<BrainCircuit className="w-5 h-5 lg:w-6 lg:h-6" />}
              items={skills.ai}
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={slideUp}
            className="w-full h-full"
          >
            <SkillBox
              title="Security"
              tag="// APPSEC"
              icon={<ShieldCheck className="w-5 h-5 lg:w-6 lg:h-6" />}
              items={skills.security}
            />
          </motion.div>
        </div>
      </MagicContainer>
    </section>
  );
}

function SkillBox({
  title,
  tag,
  icon,
  items,
}: {
  title: string;
  tag: string;
  icon: React.ReactNode;
  items: string[];
}) {
  return (
    <MagicCard
      enableStars={false}
      enableTilt={false}
      clickEffect={true}
      className="keycap-card w-full h-full p-5 sm:p-6 pb-7 sm:pb-8 flex flex-col gap-4 group"
    >
      <div className="flex flex-col relative z-10 pointer-events-none">
        <p className="font-mono text-[10px] lg:text-xs text-sky-600 dark:text-sky-400 mb-2 font-bold">
          {tag}
        </p>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl !bg-sky-100 dark:!bg-[#141418] !text-blue-600 dark:!text-sky-400 !border !border-slate-200 dark:!border-white/10 shadow-sm shrink-0">
            {icon}
          </div>
          <h4 className="text-lg sm:text-xl font-heading font-bold text-slate-900 dark:text-white leading-tight">
            {title}
          </h4>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 relative z-10">
        {items.map((item, idx) => (
          <span
            key={idx}
            className="flex items-center gap-1.5 font-mono px-2.5 py-1.5 text-xs lg:text-[13px] font-bold !bg-white/95 dark:!bg-[#131316] !border !border-slate-200 dark:!border-white/[0.1] rounded-lg text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:!border-slate-400 dark:hover:!border-white/40 transition-colors cursor-default shadow-sm dark:shadow-none whitespace-nowrap"
          >
            <GetSkillIcon name={item} />
            {item}
          </span>
        ))}
      </div>
    </MagicCard>
  );
}
