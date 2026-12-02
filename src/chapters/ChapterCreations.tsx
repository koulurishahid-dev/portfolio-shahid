import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Info, Sparkles } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { GithubIcon } from '../components/SocialIcons';
import { TiltCard } from '../animations/TiltCard';
import { Magnetic } from '../animations/Magnetic';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { soundEngine } from '../cinematic/CinematicSoundEngine';

interface CreationReelProps {
  project: ProjectItem;
  index: number;
  isDesktop: boolean;
  shouldReduceMotion: boolean | null;
  onSelect: (p: ProjectItem) => void;
}

const CreationReel: React.FC<CreationReelProps> = ({
  project,
  index,
  isDesktop,
  shouldReduceMotion,
  onSelect,
}) => {
  const reelRef = useRef<HTMLElement>(null);
  const isReversed = index % 2 === 1;
  const numLabel = String(index + 1).padStart(2, '0');

  const { scrollYProgress } = useScroll({
    target: reelRef,
    offset: ['start 90%', 'end 15%'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], isDesktop ? [-28, 28] : [-10, 10]);
  const textY = useTransform(scrollYProgress, [0, 1], isDesktop ? [24, -24] : [10, -10]);
  const scale = useTransform(scrollYProgress, [0, 0.35, 1], [0.95, 1, 0.98]);

  return (
    <article
      id={`creation-${project.id}`}
      ref={reelRef}
      className="relative py-14 sm:py-20 border-b border-white/10 last:border-b-0"
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { scale }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        {/* Visual Preview Frame */}
        <div
          className={`lg:col-span-7 ${
            isReversed ? 'lg:order-2' : 'lg:order-1'
          } relative`}
        >
          <TiltCard
            maxRotation={isDesktop ? 4 : 0}
            scaleOnHover={isDesktop ? 1.015 : 1}
            className="relative rounded-2xl overflow-hidden bg-[#121216] border border-white/15 shadow-2xl group"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
              <motion.img
                style={shouldReduceMotion ? undefined : { y: imgY, scale: 1.08 }}
                src={project.imageUrl}
                alt={`${project.title} preview`}
                loading="lazy"
                className="w-full h-full object-cover will-change-transform transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'><rect width='800' height='500' fill='%2309090B'/><circle cx='400' cy='250' r='80' fill='%23DC2626' opacity='0.3'/><text x='50%' y='52%' font-size='24' font-family='sans-serif' font-weight='700' fill='%23FFFFFF' text-anchor='middle'>${encodeURIComponent(project.title)}</text></svg>`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

              {/* Top Reel Metadata */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-black/75 border border-white/15 backdrop-blur-md text-[11px] font-mono text-zinc-200">
                  REEL {numLabel} // {project.category}
                </span>
                {project.isConcept && (
                  <span className="px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-300 text-[10px] font-mono uppercase tracking-wider">
                    Concept
                  </span>
                )}
              </div>

              {/* Bottom Hover Prompt */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="text-xs font-mono text-zinc-300">
                  {project.badge || project.category}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playInteractionChime(700);
                    onSelect(project);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-600/90 hover:bg-red-600 text-white text-xs font-semibold backdrop-blur-md transition-colors cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>Inspect Reel</span>
                </button>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Editorial Typography & Dossier */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: textY }}
          className={`lg:col-span-5 ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          } relative flex flex-col justify-center`}
        >
          {/* Oversized Overlapping Index */}
          <div
            aria-hidden="true"
            className="font-display font-extrabold text-7xl sm:text-8xl leading-none text-white/[0.06] select-none -mb-8 sm:-mb-10"
          >
            {numLabel}
          </div>

          <h3 className="relative z-10 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.05] mb-4">
            {project.title}
          </h3>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-5">
            {project.description}
          </p>

          {/* Contribution / Impact Callout */}
          {project.businessImpact && (
            <div className="mb-5 pl-4 border-l-2 border-red-600">
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-red-400 mb-1">
                Contribution &amp; Impact
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {project.businessImpact}
              </p>
            </div>
          )}

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-7">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playInteractionChime(760)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(220,38,38,0.35)] transition-all"
              >
                <span>{project.isConcept ? 'Explore Concept' : 'Live Experience'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Magnetic>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-medium transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                soundEngine.playInteractionChime(640);
                onSelect(project);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-zinc-400 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Case Study</span>
              <Sparkles className="w-3.5 h-3.5 text-red-500" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </article>
  );
};

export const ChapterCreations: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)', true);

  return (
    <section
      id="creations"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-white/10"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-red-500 mb-3">
              Chapter 04 · The Creations
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase leading-[0.95]">
              Featured <span className="text-red-500">Reels.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md font-light leading-relaxed">
            Production platforms, full-stack architectures, client ventures, and future healthcare
            concepts — each engineered as a distinct digital experience.
          </p>
        </div>

        {/* Quick Reel Jump Strip */}
        <div className="flex flex-wrap gap-2 pb-8 border-b border-white/10">
          {PROJECTS_DATA.map((p, idx) => (
            <a
              key={p.id}
              href={`#creation-${p.id}`}
              className="px-3.5 py-1.5 rounded-full bg-white/[0.03] hover:bg-red-600/20 border border-white/10 hover:border-red-500/40 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
            >
              {String(idx + 1).padStart(2, '0')} · {p.title.split('—')[0].trim()}
            </a>
          ))}
        </div>

        {/* Sequential Featured Project Reels */}
        <div>
          {PROJECTS_DATA.map((project, index) => (
            <CreationReel
              key={project.id}
              project={project}
              index={index}
              isDesktop={isDesktop}
              shouldReduceMotion={shouldReduceMotion}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Full Case Study Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
