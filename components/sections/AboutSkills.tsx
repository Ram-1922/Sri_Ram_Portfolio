"use client";

import { motion, Variants } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data";
import { BrainCircuit, Code2, Database, Sparkles, Flame, Server, HardDrive, Terminal } from "lucide-react";
import { MagicContainer, MagicCard } from "@/components/ui/MagicBento";
import { IosCard } from "@/components/ui/IosCard";

const GetSkillIcon = ({ name }: { name: string }) => {
  const n = name.toLowerCase();
  if (n.includes('react') || n.includes('next') || n.includes('tailwind') || n.includes('css') || n.includes('html')) 
    return <Code2 className="text-blue-500 dark:text-sky-400 w-4 h-4 lg:w-5 lg:h-5" />;
  if (n.includes('python') || n.includes('ai') || n.includes('gemini') || n.includes('rag') || n.includes('ollama')) 
    return <BrainCircuit className="text-blue-500 dark:text-sky-400 w-4 h-4 lg:w-5 lg:h-5" />;
  if (n.includes('node') || n.includes('js') || n.includes('express')) 
    return <Flame className="text-blue-500 dark:text-sky-400 w-4 h-4 lg:w-5 lg:h-5" />;
  if (n.includes('mongo') || n.includes('mysql') || n.includes('sql')) 
    return <Database className="text-blue-500 dark:text-sky-400 w-4 h-4 lg:w-5 lg:h-5" />;
    
  return <Terminal className="text-blue-500 dark:text-sky-400 w-4 h-4 lg:w-5 lg:h-5" />;
};

export default function AboutSkills() {
  const { about, skills } = PORTFOLIO_DATA;
  const SKILLS_DBMS = ["MongoDB", "MySQL"];

  const slideFromLeft: Variants = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
  };
  const slideFromRight: Variants = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
  };
  const slideUp: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
  };

  return (
    <section id="skills" className="py-20 -mb-18 lg:py-32 w-[90%] lg:w-[75%] mx-auto overflow-visible relative">
      <MagicContainer 
        className="flex flex-col lg:grid lg:grid-cols-6 lg:grid-rows-3 gap-6 lg:min-h-[820px] relative z-10 overflow-visible" 
        enableSpotlight={true} 
        glowColor="255, 255, 255"
      >
        
        {/* ========================================= */}
        {/* DESKTOP LAYOUT (Hidden on mobile)         */}
        {/* ========================================= */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={slideFromLeft} className="hidden lg:block w-full lg:col-span-3 lg:row-span-2 h-full">
          <MagicCard enableStars={false} enableTilt={true} clickEffect={true} 
            className="ios-3d-card ios-slant-right w-full h-full p-8 lg:p-10 xl:p-12 rounded-tl-[3rem] rounded-bl-[2rem] rounded-tr-[2rem] rounded-br-[2rem] relative group overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex gap-2 mb-6 relative z-10 pointer-events-none">
                <div className="w-3 h-3 rounded-full bg-red-400 shadow-sm" />
                <div className="w-3 h-3 rounded-full bg-yellow-400 shadow-sm" />
                <div className="w-3 h-3 rounded-full bg-green-400 shadow-sm" />
              </div>
              
              <h3 className="text-4xl xl:text-5xl font-heading font-black mb-5 text-slate-900 dark:text-white flex items-center gap-4 relative z-10 pointer-events-none leading-tight">
                <span>{about.heading}<span className="text-blue-500">.</span></span> <Sparkles className="text-blue-500 dark:text-sky-400 animate-pulse w-8 h-8 xl:w-10 xl:h-10 shrink-0" />
              </h3>
              
              <p className="font-mono text-sm uppercase tracking-wider mb-5 font-bold relative z-10 pointer-events-none bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 w-fit">// ABOUT_ME.md</p>
            </div>
            
            <div className="space-y-4 xl:space-y-5 select-text text-base xl:text-lg text-slate-700 dark:text-gray-300 font-medium leading-relaxed relative z-10 pointer-events-none my-auto">
              {about.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </MagicCard>
        </motion.div>

        {/* ========================================= */}
        {/* MOBILE LAYOUT (Hidden on desktop)         */}
        {/* ========================================= */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={slideFromLeft} className="block lg:hidden w-full h-auto relative">
          <IosCard
            className="w-full h-fit p-6 sm:p-8 rounded-[2rem] relative overflow-hidden flex flex-col"
          >
            <div className="flex gap-2 mb-5 relative z-10 pointer-events-none">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400 shadow-sm" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-sm" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400 shadow-sm" />
            </div>
            
            <h3 className="text-3xl sm:text-4xl font-heading font-black mb-3 text-slate-900 dark:text-white flex items-center gap-3 relative z-10 pointer-events-none leading-tight">
              <span>{about.heading}<span className="text-blue-500">.</span></span> <Sparkles className="text-blue-500 dark:text-sky-400 animate-pulse w-6 h-6 shrink-0" />
            </h3>
            
            <p className="font-mono text-xs uppercase tracking-wider mb-4 font-bold relative z-10 pointer-events-none bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 w-fit">// ABOUT_ME.md</p>
            
            <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-gray-300 font-medium leading-relaxed relative z-10 pointer-events-none">
              {about.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </IosCard>
        </motion.div>


        {/* LANGUAGES */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={slideFromRight} className="w-full lg:col-span-3 lg:row-span-1 h-auto lg:h-full">
           <SkillBox title="Languages" tag="// WORKFLOW" icon={<Terminal className="w-5 h-5 lg:w-7 lg:h-7" />} items={skills.tools} />
        </motion.div>

        {/* TOOLS & AI */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={slideFromRight} className="w-full lg:col-span-3 lg:row-span-1 h-auto lg:h-full">
          <SkillBox title="Tools & AI Integrations" tag="// ML_MODELS" icon={<BrainCircuit className="w-5 h-5 lg:w-7 lg:h-7" />} items={skills.ai} />
        </motion.div>

        {/* FRONTEND */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={slideUp} className="w-full lg:col-span-2 lg:row-span-1 h-auto lg:h-full">
          <SkillBox title="Frontend & Design" tag="// UI_UX" icon={<Code2 className="w-5 h-5 lg:w-7 lg:h-7" />} items={skills.frontend} />
        </motion.div>

        {/* BACKEND */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={slideUp} className="w-full lg:col-span-2 lg:row-span-1 h-auto lg:h-full">
          <SkillBox title="Backend Systems" tag="// SERVER" icon={<HardDrive className="w-5 h-5 lg:w-7 lg:h-7" />} items={skills.backend} />
        </motion.div>

        {/* DATABASES */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={slideUp} className="w-full lg:col-span-2 lg:row-span-1 h-auto lg:h-full">
          <SkillBox title="Databases" tag="// DBMS" icon={<Database className="w-5 h-5 lg:w-7 lg:h-7" />} items={SKILLS_DBMS} />
        </motion.div>

      </MagicContainer>
    </section>
  );
}

function SkillBox({ title, tag, icon, items }: { title: string, tag: string, icon: React.ReactNode, items: string[] }) {
  return (
    <MagicCard enableStars={false} enableTilt={true} clickEffect={true} 
      className="ios-3d-card ios-slant-left w-full h-full min-h-[220px] lg:min-h-0 lg:h-full p-5 sm:p-6 lg:p-8 flex flex-col group overflow-hidden rounded-[1.75rem]"
    >
      <div className="flex flex-col mb-4 lg:mb-6 relative z-10 pointer-events-none">
        <p className="font-mono text-[10px] lg:text-xs text-sky-600 dark:text-sky-400 mb-2 lg:mb-3 font-bold">{tag}</p>
        <div className="flex items-center gap-3">
          <div className="p-2.5 lg:p-3 rounded-2xl !bg-sky-100 dark:!bg-[#141418] !text-blue-600 dark:!text-sky-400 !border !border-slate-200 dark:!border-white/10 shadow-sm">{icon}</div>
          <h4 className="text-lg sm:text-xl lg:text-2xl font-heading font-bold text-slate-900 dark:text-white leading-tight">{title}</h4>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 lg:gap-3 mt-auto relative z-10">
        {items.map((item, idx) => (
          <span key={idx} className="flex items-center gap-1.5 lg:gap-2 font-mono px-2.5 py-1 sm:px-3 sm:py-1.5 lg:px-3.5 lg:py-1.5 text-xs lg:text-sm font-bold !bg-white dark:!bg-[#131316] !border !border-slate-200 dark:!border-white/[0.09] rounded-lg lg:rounded-xl text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:!border-slate-400 dark:hover:!border-white/45 hover:scale-105 transition-all cursor-default shadow-sm dark:shadow-none whitespace-nowrap">
            <GetSkillIcon name={item} />
            {item}
          </span>
        ))}
      </div>
    </MagicCard>
  );
}