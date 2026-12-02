import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Server, Binary, Database, Cpu } from 'lucide-react';
import { SKILLS_CATEGORIES, PERSONAL_INFO } from '../data/portfolioData';
import { soundEngine } from '../cinematic/CinematicSoundEngine';

const DOMAIN_ICONS = [Code2, Server, Binary, Database, Cpu];

export const ChapterMind: React.FC = () => {
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);
  const activeDomain = SKILLS_CATEGORIES[activeDomainIdx];

  const philosophyTriad = [
    { word: 'LEARN.', detail: PERSONAL_INFO.philosophy.learn, index: '01' },
    { word: 'BUILD.', detail: PERSONAL_INFO.philosophy.build, index: '02' },
    { word: 'GROW.', detail: PERSONAL_INFO.philosophy.grow, index: '03' },
  ];

  return (
    <section
      id="mind"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-white/10"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-red-500 mb-3">
              Chapter 03 · The Mind
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase leading-[0.95]">
              Systems &amp; <span className="text-red-500">Intelligence.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md font-light leading-relaxed">
            {PERSONAL_INFO.philosophy.conclusion}
          </p>
        </div>

        {/* Philosophy Kinetic Triptych: LEARN. BUILD. GROW. */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/10 mb-16 sm:mb-24 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {philosophyTriad.map((item) => (
            <div
              key={item.word}
              className="group py-8 sm:py-10 md:px-8 first:md:pl-0 last:md:pr-0 transition-colors"
            >
              <div className="text-[10px] font-mono text-red-500 tracking-[0.3em] mb-2">
                AXIOM {item.index}
              </div>
              <div className="font-display font-extrabold text-3xl sm:text-5xl text-white group-hover:text-red-500 transition-colors tracking-tight mb-3">
                {item.word}
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Interactive Cognitive Domain Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Domain Selector */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-zinc-500 mb-2">
              Select Neural Domain
            </div>
            {SKILLS_CATEGORIES.map((cat, idx) => {
              const Icon = DOMAIN_ICONS[idx % DOMAIN_ICONS.length];
              const isSelected = idx === activeDomainIdx;
              return (
                <button
                  key={cat.title}
                  type="button"
                  onClick={() => {
                    setActiveDomainIdx(idx);
                    soundEngine.playInteractionChime(540 + idx * 70);
                  }}
                  className={`group flex items-center justify-between p-4 sm:p-5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#141418] border-red-500/60 shadow-[0_0_25px_rgba(220,38,38,0.16)]'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`p-2.5 rounded-lg border transition-colors ${
                        isSelected
                          ? 'bg-red-600/20 border-red-500/40 text-red-400'
                          : 'bg-white/5 border-white/10 text-zinc-400 group-hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-bold text-white truncate">
                        {cat.title}
                      </div>
                      <div className="text-xs text-zinc-500 font-mono">
                        {cat.skills.length} {cat.skills.length === 1 ? 'capability' : 'capabilities'}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-mono ${
                      isSelected ? 'text-red-400' : 'text-zinc-600'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Domain Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
                className="relative p-6 sm:p-10 rounded-2xl bg-[#111115]/95 border border-white/10 backdrop-blur-md overflow-hidden"
              >
                {/* Subtle Radial Accent */}
                <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-red-600/10 blur-3xl" />

                <div className="relative z-10">
                  <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-red-400 mb-2">
                    Domain 0{activeDomainIdx + 1} · Active Stack
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                    {activeDomain.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mb-8 max-w-xl">
                    {activeDomain.description}
                  </p>

                  {/* Node Matrix (No Progress Bars) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeDomain.skills.map((skill, sIdx) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25, delay: sIdx * 0.04 }}
                        className="p-4 rounded-xl bg-black/50 border border-white/10 hover:border-red-500/45 transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                          <span className="text-sm font-semibold text-white truncate">
                            {skill.name}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border flex-shrink-0 ${
                            skill.status === 'Working Knowledge'
                              ? 'bg-red-950/60 text-red-300 border-red-500/30'
                              : skill.status === 'Learning'
                                ? 'bg-white/10 text-zinc-200 border-white/20'
                                : 'bg-zinc-900 text-zinc-400 border-zinc-700'
                          }`}
                        >
                          {skill.status}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
