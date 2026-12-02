import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, ArrowDown, MapPin, Globe, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../components/SocialIcons';
import { Magnetic } from '../animations/Magnetic';
import { useSmoothScroll } from '../animations/useSmoothScroll';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { soundEngine } from '../cinematic/CinematicSoundEngine';

const DYNAMIC_ROLES = [
  'Founder · SLRJ Digital',
  'B.Tech AI & ML Student',
  'Full-Stack Web Developer',
  'Technology Entrepreneur',
];

export const ChapterIdentity: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)', true);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % DYNAMIC_ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? -65 : -25]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 55 : -15]);
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      id="identity"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 sm:pt-28 lg:pt-24 overflow-hidden"
    >
      {/* Left Vertical Chapter Rail (Desktop) */}
      <div className="hidden xl:flex flex-col items-center gap-4 fixed left-5 top-1/2 -translate-y-1/2 z-20 pointer-events-none select-none opacity-60">
        <span className="w-[1px] h-12 bg-gradient-to-b from-transparent to-red-500/70" />
        <span className="writing-vertical text-[10px] font-mono tracking-[0.35em] text-zinc-400 uppercase">
          CH.01 — IDENTITY
        </span>
        <span className="w-[1px] h-12 bg-gradient-to-t from-transparent to-white/20" />
      </div>

      <motion.div
        style={{ opacity: shouldReduceMotion ? 1 : sectionOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT EDITORIAL COLUMN */}
          <motion.div
            style={{ y: shouldReduceMotion ? 0 : contentY }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Telemetry Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-2.5 mb-6"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/70 border border-red-500/40 text-red-400 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em]">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                <span>Chapter 01 · The Identity</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-[10px] sm:text-[11px] font-mono">
                <MapPin className="w-3 h-3 text-red-500" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </motion.div>

            {/* Oversized Editorial Name */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold tracking-tight leading-[0.92] text-5xl sm:text-7xl xl:text-[5.5rem] uppercase"
            >
              <span className="block text-white">SHAHID</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-white">
                KOULURI
              </span>
            </motion.h1>

            {/* Dynamic Role Switcher */}
            <div className="mt-5 h-7 overflow-hidden flex items-center gap-3">
              <span className="w-6 h-[1px] bg-red-600" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={DYNAMIC_ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-red-400 font-semibold"
                >
                  {DYNAMIC_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Statement */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-lg sm:text-2xl font-light text-zinc-200 leading-snug max-w-2xl"
            >
              Building <span className="text-white font-semibold">Technology.</span>{' '}
              Creating <span className="text-red-400 font-semibold">Possibilities.</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed"
            >
              {PERSONAL_INFO.hero.supportingText}
            </motion.p>

            {/* Action Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <a
                  href="#creations"
                  onClick={(e) => {
                    e.preventDefault();
                    soundEngine.playInteractionChime(660);
                    scrollTo('#creations', { offset: -64 });
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm tracking-wide shadow-[0_0_28px_rgba(220,38,38,0.45)] transition-all cursor-pointer group"
                >
                  <span>Explore Creations</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#connect"
                  onClick={(e) => {
                    e.preventDefault();
                    soundEngine.playInteractionChime(520);
                    scrollTo('#connect', { offset: -64 });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-sm transition-colors cursor-pointer"
                >
                  <span>Initiate Connection</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Social Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-5 text-xs font-mono text-zinc-400"
            >
              <a
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-zinc-300" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-zinc-300" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-zinc-300" />
                <span>Instagram</span>
              </a>
              <a
                href={PERSONAL_INFO.social.slrjDigital}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>SLRJ Digital</span>
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT ANAMORPHIC PORTRAIT FRAME */}
          <motion.div
            style={{ y: shouldReduceMotion ? 0 : portraitY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-[4/5]">
              {/* Crimson Rim Glow */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-red-600/25 via-transparent to-white/10 blur-2xl pointer-events-none" />

              {/* Frame Container */}
              <div className="relative h-full w-full rounded-2xl overflow-hidden border border-white/15 bg-[#121216]/90 shadow-2xl">
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt="Shahid Kouluri — Founder of SLRJ Digital"
                  className="w-full h-full object-cover object-top scale-[1.02] hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-black/20" />

                {/* Corner Viewfinder Reticles */}
                <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-red-500/80" />
                <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-red-500/80" />
                <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-red-500/80" />
                <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-red-500/80" />

                {/* Bottom Dossier Overlay */}
                <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-400">
                      REC · 01
                    </div>
                    <div className="text-sm font-bold text-white tracking-tight">
                      Shahid Kouluri
                    </div>
                    <div className="text-[11px] text-zinc-400 font-mono">
                      B.Tech AI &amp; ML · Founder
                    </div>
                  </div>
                  <div className="p-2 rounded-lg bg-black/70 border border-white/15 backdrop-blur-md">
                    <Cpu className="w-4 h-4 text-red-500" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-12 lg:mt-16 flex items-center justify-center lg:justify-start gap-3 text-zinc-500 text-[11px] font-mono uppercase tracking-[0.25em]">
          <button
            type="button"
            onClick={() => scrollTo('#journey', { offset: -64 })}
            className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5 text-red-500 animate-bounce" />
            <span>Scroll to enter Chapter 02 — The Journey</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
