import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin, Calendar, Sparkles } from 'lucide-react';
import {
  PERSONAL_INFO,
  ABOUT_CARDS,
  EXPERIENCE_DATA,
  LEARNING_JOURNEY,
} from '../data/portfolioData';
import { soundEngine } from '../cinematic/CinematicSoundEngine';

export const ChapterJourney: React.FC = () => {
  const [activeExpIndex, setActiveExpIndex] = useState(0);
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgTextX = useTransform(scrollYProgress, [0, 1], [-80, 120]);

  const activeExp = EXPERIENCE_DATA[activeExpIndex];
  const activePillar = ABOUT_CARDS[activePillarIndex];

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden border-t border-white/10"
    >
      {/* Kinetic Oversized Background Watermark */}
      <motion.div
        style={{ x: shouldReduceMotion ? 0 : bgTextX }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-14 left-0 whitespace-nowrap font-display font-extrabold text-[14vw] leading-none text-white/[0.025] uppercase"
      >
        BEYOND THE CODE · JOURNEY ·
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-red-500 mb-3">
              Chapter 02 · The Journey
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase leading-[0.95]">
              Beyond <span className="text-red-500">the Code.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md font-light leading-relaxed">
            Practical learning over passive theory — building ventures, engineering systems, and
            evolving through real-world execution.
          </p>
        </div>

        {/* PART A: Asymmetric Manifesto + Interactive Identity Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-20 border-b border-white/10">
          {/* Editorial Manifesto */}
          <div className="lg:col-span-6 space-y-5 text-zinc-300 text-base sm:text-lg leading-relaxed font-light">
            <p className="text-white font-normal text-lg sm:text-xl leading-snug">
              {PERSONAL_INFO.about.intro1}
            </p>
            <p>{PERSONAL_INFO.about.intro2}</p>
            <p className="text-zinc-400">{PERSONAL_INFO.about.intro3}</p>
          </div>

          {/* Interactive 4-Pillar Editorial Index (Not a card grid) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="flex flex-wrap gap-2 mb-6">
              {ABOUT_CARDS.map((card, idx) => {
                const isSelected = idx === activePillarIndex;
                return (
                  <button
                    key={card.role}
                    type="button"
                    onClick={() => {
                      setActivePillarIndex(idx);
                      soundEngine.playInteractionChime(580 + idx * 60);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-red-600 text-white border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.4)]'
                        : 'bg-white/[0.03] text-zinc-400 border-white/10 hover:text-white hover:border-white/25'
                    }`}
                  >
                    0{idx + 1} · {card.role}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.role}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-8 rounded-2xl bg-[#111115]/90 border border-white/10 backdrop-blur-md"
              >
                <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-red-400 mb-2">
                  {activePillar.badge}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  {activePillar.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-5">
                  {activePillar.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activePillar.highlights.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* PART B: Interactive Chronological Timeline */}
        <div className="pt-16 sm:pt-20">
          <div className="flex items-center justify-between mb-8">
            <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-zinc-400">
              Interactive Timeline · Experience &amp; Education
            </span>
            <span className="text-[11px] font-mono text-red-400">
              {activeExpIndex + 1} / {EXPERIENCE_DATA.length}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Timeline Selector Rail */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {EXPERIENCE_DATA.map((exp, idx) => {
                const isSelected = idx === activeExpIndex;
                return (
                  <button
                    key={exp.company}
                    type="button"
                    onClick={() => {
                      setActiveExpIndex(idx);
                      soundEngine.playInteractionChime(620 + idx * 80);
                    }}
                    className={`text-left p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? 'bg-[#141418] border-red-500/60 shadow-[0_0_25px_rgba(220,38,38,0.18)]'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/25'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-red-600" />
                    )}
                    <div className="text-[11px] font-mono text-red-400 mb-1">{exp.period}</div>
                    <div className="text-lg font-bold text-white">{exp.company}</div>
                    <div className="text-xs text-zinc-400 mt-0.5">{exp.role}</div>
                  </button>
                );
              })}
            </div>

            {/* Active Timeline Dossier */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExp.company}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 sm:p-10 rounded-2xl bg-[#111115]/95 border border-white/10 backdrop-blur-md"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400 mb-2">
                        <span className="inline-flex items-center gap-1.5 text-red-400">
                          <Calendar className="w-3.5 h-3.5" />
                          {activeExp.period}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {activeExp.location}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                        {activeExp.role} — <span className="text-red-500">{activeExp.company}</span>
                      </h3>
                    </div>

                    <a
                      href={activeExp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-red-600 border border-white/15 hover:border-red-500 text-xs font-mono text-white transition-colors"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                    {activeExp.description}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {activeExp.activities.map((act) => (
                      <li
                        key={act}
                        className="flex items-start gap-3 text-sm text-zinc-400 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-5 border-t border-white/10">
                    {activeExp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-red-950/40 border border-red-500/25 text-red-300 text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* PART C: Continuous Learning Vectors Strip */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.28em] text-zinc-400 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Active Learning Vectors</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEARNING_JOURNEY.slice(0, 4).map((item) => (
              <div
                key={item.area}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-red-500/40 transition-colors"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-red-400 mb-1">
                  {item.status}
                </div>
                <div className="text-sm font-bold text-white mb-1">{item.area}</div>
                <div className="text-xs text-zinc-400 leading-relaxed">{item.focus}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
