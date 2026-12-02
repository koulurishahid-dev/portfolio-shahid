import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  Cpu,
  Zap,
  HeartPulse,
  Layers,
  ShieldCheck,
  Rocket,
  Compass,
  ArrowUpRight,
} from 'lucide-react';
import { PERSONAL_INFO, VISION_AREAS } from '../data/portfolioData';
import { soundEngine } from '../cinematic/CinematicSoundEngine';

const renderVisionIcon = (name: string) => {
  switch (name) {
    case 'Cpu':
      return <Cpu className="w-6 h-6" />;
    case 'Zap':
      return <Zap className="w-6 h-6" />;
    case 'HeartPulse':
      return <HeartPulse className="w-6 h-6" />;
    case 'Layers':
      return <Layers className="w-6 h-6" />;
    case 'ShieldCheck':
      return <ShieldCheck className="w-6 h-6" />;
    case 'Rocket':
      return <Rocket className="w-6 h-6" />;
    default:
      return <Compass className="w-6 h-6" />;
  }
};

export const ChapterVision: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [100, -140]);
  const activeArea = VISION_AREAS[activeIdx];

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden border-t border-white/10"
    >
      {/* Kinetic Watermark */}
      <motion.div
        style={{ x: shouldReduceMotion ? 0 : watermarkX }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-10 left-0 whitespace-nowrap font-display font-extrabold text-[13vw] leading-none text-white/[0.025] uppercase"
      >
        SLRJ DIGITAL · LONG-TERM VISION ·
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-4xl mb-14 sm:mb-20">
          <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-red-500 mb-3">
            Chapter 05 · The Vision
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase leading-[0.95] mb-6">
            Think Long-Term.{' '}
            <span className="text-red-500">Build Consistently.</span>
          </h2>
          <p className="text-base sm:text-xl text-zinc-300 font-light leading-relaxed max-w-2xl">
            {PERSONAL_INFO.vision.statement}
          </p>

          <div className="mt-6">
            <a
              href={PERSONAL_INFO.social.slrjDigital}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-red-400 hover:text-red-300 transition-colors"
            >
              <span>Explore SLRJ Digital Venture</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Interactive 6-Horizon Switchboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Horizon List */}
          <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
            {VISION_AREAS.map((area, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={area.title}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    soundEngine.playInteractionChime(500 + idx * 55);
                  }}
                  className={`w-full py-4 sm:py-5 px-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-red-600/10' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`text-xs font-mono ${
                        isSelected ? 'text-red-500 font-bold' : 'text-zinc-600'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-base sm:text-lg font-bold truncate transition-colors ${
                        isSelected ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {area.title}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-mono uppercase tracking-widest hidden sm:inline ${
                      isSelected ? 'text-red-400' : 'text-zinc-600'
                    }`}
                  >
                    {isSelected ? 'Active' : 'Inspect'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Spotlight Horizon Stage */}
          <div className="lg:col-span-6 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArea.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="w-full p-8 sm:p-10 rounded-2xl bg-[#111115]/95 border border-white/10 backdrop-blur-md flex flex-col justify-between relative overflow-hidden"
              >
                <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-red-600/15 blur-3xl" />

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-red-600/15 border border-red-500/35 text-red-400 flex items-center justify-center mb-6">
                    {renderVisionIcon(activeArea.iconName)}
                  </div>

                  <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-red-400 mb-2">
                    Horizon 0{activeIdx + 1} // {activeArea.tagline}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                    {activeArea.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {activeArea.description}
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>SLRJ DIGITAL // ROADMAP</span>
                  <span className="text-red-400">0{activeIdx + 1} / 0{VISION_AREAS.length}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
