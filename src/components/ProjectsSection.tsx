import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Box, Expand, Play, Sparkles } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const SLIDE_INTERVAL_MS = 3400;

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const [thumbIdx, setThumbIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const isOffset = index % 2 === 1;
  const hasMultipleSlides = project.images.length > 1;

  // Auto-advance multi-slide showcases every ~3.4s (pauses cleanly on hover)
  useEffect(() => {
    if (!hasMultipleSlides || isHovered) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setThumbIdx((prev) => (prev + 1) % project.images.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [hasMultipleSlides, isHovered, project.images.length]);

  const glowStyle =
    project.accentTone === 'cherry'
      ? 'var(--accent-cherry-glow)'
      : project.accentTone === 'brown'
        ? 'var(--orb-2)'
        : 'var(--orb-1)';

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={isOffset ? 'md:mt-8' : ''}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="liquid-glass liquid-glass-interactive group relative overflow-hidden rounded-[28px] p-4 sm:p-5">
        {/* Soft colored corner glow behind mockup */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-70 blur-[70px] transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glowStyle }}
        />

        {/* Visual Showcase Frame (Uniform real site screenshots for ALL projects) */}
        <div
          onClick={() => onSelect(project)}
          role="button"
          tabIndex={0}
          data-cursor={project.is3D ? '3D Studio' : 'Inspect'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(project);
            }
          }}
          className="relative cursor-pointer overflow-hidden rounded-[20px] border border-[var(--glass-border-strong)] bg-[var(--bg-canvas-alt)]"
        >
          {/* Minimal Safari / Glass Window Bar */}
          <div className="flex items-center justify-between border-b border-[var(--glass-border)] bg-[var(--glass-bg)] px-3.5 py-2 backdrop-blur-md">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-cherry)]/80" />
              <span className="h-2 w-2 rounded-full bg-[var(--accent-brown)]/65" />
              <span className="h-2 w-2 rounded-full bg-[var(--text-muted)]/45" />
            </div>
            <span className="font-mono-tech text-[10px] tracking-wide text-[var(--text-muted)]">
              {project.is3D
                ? 'midnight-classics · interactive 3D'
                : project.liveUrl?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </span>
            <Expand className="h-3 w-3 text-[var(--text-muted)] transition-transform group-hover:scale-110 group-hover:text-[var(--accent-cherry)]" />
          </div>

          {/* Auto-Sliding Real Screenshot Viewport */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A101D]">
            <AnimatePresence mode="wait">
              <motion.img
                key={project.images[thumbIdx]?.src}
                src={project.images[thumbIdx]?.src}
                alt={project.images[thumbIdx]?.caption ?? project.title}
                loading="lazy"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </AnimatePresence>

            {/* Floating Interactive 3D Pill on Midnight Classics screenshot */}
            {project.is3D ? (
              <div className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0B1221]/72 px-3.5 py-1.5 text-[11px] font-semibold text-[#F6F1E9] backdrop-blur-xl transition-all duration-300 group-hover:border-[#A6263E] group-hover:bg-[#A6263E]/80">
                <Play className="h-3 w-3 fill-current" />
                <span>Launch Interactive 3D</span>
              </div>
            ) : (
              <div className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/25 bg-[#0B1221]/68 px-3 py-1 font-mono-tech text-[10px] text-[#F6F1E9] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                Inspect Case Study
              </div>
            )}

            {/* Slide counter chip for multi-slide showcases */}
            {hasMultipleSlides && (
              <div className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/20 bg-[#0B1221]/60 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#F6F1E9] backdrop-blur-md">
                {thumbIdx + 1} / {project.images.length}
              </div>
            )}
          </div>
        </div>

        {/* Auto-Playing Slide Indicators */}
        {hasMultipleSlides && (
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {project.images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setThumbIdx(i)}
                aria-label={`Preview screen ${i + 1} of ${project.title}`}
                className={`relative h-1.5 overflow-hidden rounded-full transition-all ${
                  i === thumbIdx
                    ? 'w-8 bg-[var(--glass-border-strong)]'
                    : 'w-2 bg-[var(--glass-border-strong)] hover:bg-[var(--accent-brown)]'
                }`}
              >
                {i === thumbIdx && (
                  <motion.span
                    key={`${thumbIdx}-${isHovered ? 'paused' : 'play'}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isHovered ? 1 : 1 }}
                    transition={{
                      duration: isHovered ? 0.2 : SLIDE_INTERVAL_MS / 1000,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: '0% 50%' }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-cherry)]"
                  />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Editorial Card Metadata */}
        <div className="mt-5 px-1">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {project.is3D ? (
                <Box className="h-3 w-3 text-[var(--accent-cherry)]" />
              ) : (
                <Sparkles className="h-3 w-3 text-[var(--accent-cherry)]" />
              )}
              {project.category}
            </span>
            <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              {project.year}
            </span>
          </div>

          <div className="mt-2 flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left"
            >
              <h3 className="font-serif-editorial text-2xl font-normal tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-cherry)] sm:text-[28px]">
                {project.title}
              </h3>
            </button>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open live site for ${project.title}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] transition-all hover:border-[var(--accent-cherry)]/50 hover:text-[var(--accent-cherry)]"
              >
                <span>Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onSelect(project)}
                aria-label={`Launch ${project.title}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--accent-cherry)]/40 bg-[var(--accent-cherry-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--accent-cherry)] transition-transform hover:scale-105"
              >
                <Box className="h-3.5 w-3.5" />
                <span>Launch 3D</span>
              </button>
            )}
          </div>

          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.cardSummary}
          </p>

          {/* Crisp 1px Outlined Pill Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="work"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:scroll-mt-28 sm:px-8 sm:py-24"
    >
      {/* Subtle Editorial Watermark anchored behind the section header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 -z-10 select-none overflow-hidden text-center sm:top-10"
      >
        <span
          className="font-serif-editorial block whitespace-nowrap text-[14vw] leading-none italic sm:text-[118px] lg:text-[148px]"
          style={{ color: 'var(--watermark-color)' }}
        >
          Selected Projects
        </span>
      </div>

      {/* Section Header */}
      <div className="mb-12 flex flex-col justify-between gap-4 sm:mb-16 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <span className="font-mono-tech text-xs font-medium tracking-[0.18em] text-[var(--accent-cherry)]">
              01
            </span>
            <span className="h-[1px] w-8 bg-[var(--glass-border-strong)]" />
            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Selected Projects
            </span>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Crafted for the web—from{' '}
            <span className="font-serif-editorial font-normal italic">3D showrooms</span> to
            production apps
          </h2>
        </div>

        <p className="max-w-xs text-xs leading-relaxed text-[var(--text-muted)] sm:text-right">
          Click any project to explore its full gallery or launch the live interactive 3D car
          directly inside the page.
        </p>
      </div>

      {/* Staggered 2-Column Offset Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-9">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
