import dynamic from "next/dynamic";
import Header from "@/components/ui/Header";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import { FlickeringGrid } from "@/components/ui/flickering-grid";

const AboutSkills = dynamic(() => import("@/components/sections/AboutSkills"));
const Projects = dynamic(() => import("@/components/sections/Projects"));
const Education = dynamic(() => import("@/components/sections/Education"));
const Experience = dynamic(() => import("@/components/sections/Experience"));
const Achievements = dynamic(() => import("@/components/sections/Achievements"));
const ExperienceContact = dynamic(() => import("@/components/sections/Contact"));

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background dark:bg-[#030305] overflow-x-clip selection:bg-blue-500/30 transition-colors duration-500">
      {/* BACKGROUND LAYER - Deep Matte Void + Blue-Tinted Hollow Space Flickering Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none transform-gpu">
        <div className="hidden dark:block absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_20%,rgba(59,130,246,0.09),transparent_70%)]" />
        <FlickeringGrid
          className="absolute inset-0 w-full h-full [mask-image:radial-gradient(ellipse_58%_54%_at_50%_50%,transparent_18%,rgba(0,0,0,0.92)_65%,transparent_100%)]"
          squareSize={10}
          gridGap={12}
          color="#60A5FA"
          maxOpacity={0.22}
          flickerChance={0.2}
          hollow={true}
        />
      </div>

      <div className="relative z-10 w-full">
        <Header />
        
        <Hero />

        <Marquee />
        <AboutSkills />
        <Projects />
        <Education />
        <Experience />
        <Achievements />
        <ExperienceContact />
        
        <footer className="w-full text-center pt-10 lg:pt-12 pb-0 text-xs sm:text-sm text-slate-700 dark:text-slate-400 border-t border-black/10 dark:border-white/5 mt-16 lg:mt-20 transition-colors duration-500 flex flex-col items-center gap-6 overflow-hidden">
          <p className="px-6">Engineered with Next.js, Framer Motion & Tailwind CSS.</p>
          <div
            className="w-full overflow-hidden flex justify-center"
            style={{
              WebkitMaskImage:
                "linear-gradient(to top, transparent 8%, rgba(0,0,0,0.42) 45%, rgba(0,0,0,0.96) 100%)",
              maskImage:
                "linear-gradient(to top, transparent 8%, rgba(0,0,0,0.42) 45%, rgba(0,0,0,0.96) 100%)",
            }}
          >
            <div className="relative w-full flex justify-center translate-x-[3.8vw] translate-y-[10%] select-none">
              {/* Offset echo layer matching layered shadow depth */}
              <p
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full font-heading font-black tracking-[0.03em] sm:tracking-[0.05em] text-[clamp(3.8rem,17.8vw,17.5rem)] leading-[0.76] scale-x-[1.05] translate-x-[10px] sm:translate-x-[18px] whitespace-nowrap text-slate-900/15 dark:text-white/15"
              >
                Sri Ram<span className="text-blue-500/20">.</span>
              </p>

              {/* Foreground strong-grain textured text */}
              <p className="relative w-full font-heading font-black tracking-[0.03em] sm:tracking-[0.05em] text-[clamp(3.8rem,17.8vw,17.5rem)] leading-[0.76] scale-x-[1.05] whitespace-nowrap footer-grain-text">
                Sri Ram<span className="footer-grain-dot">.</span>
              </p>
            </div>
          </div>
        </footer>
      </div>
      
    </main>
  );
}