import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Github,
  X,
} from 'lucide-react';
import type { ProjectItem } from '@/data/portfolio';
import type { ThemeMode } from '@/hooks/useTheme';

const MidnightClassicsViewer = lazy(() => import('@/components/MidnightClassicsViewer'));

interface ProjectModalProps {
  project: ProjectItem | null;
  theme: ThemeMode;
  onClose: () => void;
}

export function ProjectModal({ project, theme, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B15]/75 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-strong relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[30px] p-5 sm:p-8"
          >
            {/* Modal Header */}
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border-strong)] bg-[var(--accent-cherry-soft)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--accent-cherry)]">
                    {project.is3D && <Box className="h-3 w-3" />}
                    {project.category}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {project.year} · {project.role}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--glass-bg)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cherry)] hover:text-[var(--accent-cherry)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Interactive Media Area: Live 3D Studio OR Safari Glass Gallery */}
            {project.is3D ? (
              <Suspense
                fallback={
                  <div className="flex h-[430px] w-full items-center justify-center rounded-[22px] border border-[var(--glass-border)] bg-[#090d17] sm:h-[540px]">
                    <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#CBBBA8]">
                      Initializing 3D WebGL Engine...
                    </span>
                  </div>
                }
              >
                <MidnightClassicsViewer theme={theme} />
              </Suspense>
            ) : (
              project.images.length > 0 && (
                <div className="overflow-hidden rounded-[22px] border border-[var(--glass-border-strong)] bg-[var(--glass-bg-subtle)]">
                  {/* macOS/Safari Glass Window Top Chrome */}
                  <div className="flex items-center justify-between border-b border-[var(--glass-border)] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-cherry)]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-brown)]/65" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)]/45" />
                    </div>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {project.liveUrl?.replace(/^https?:\/\//, '') ?? project.title}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                      {activeSlide + 1} / {project.images.length}
                    </span>
                  </div>

                  {/* Image Stage */}
                  <div className="relative aspect-[16/9.2] w-full overflow-hidden bg-[var(--bg-canvas-alt)]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={project.images[activeSlide].src}
                        src={project.images[activeSlide].src}
                        alt={project.images[activeSlide].caption}
                        initial={{ opacity: 0, scale: 1.01 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="h-full w-full object-cover object-top"
                      />
                    </AnimatePresence>

                    {project.images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlide(
                              (prev) => (prev - 1 + project.images.length) % project.images.length,
                            )
                          }
                          aria-label="Previous screenshot"
                          className="liquid-glass-strong absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[var(--text-primary)] transition-transform hover:scale-105"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlide((prev) => (prev + 1) % project.images.length)
                          }
                          aria-label="Next screenshot"
                          className="liquid-glass-strong absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[var(--text-primary)] transition-transform hover:scale-105"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Caption + Thumbnails */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--glass-border)] px-4 py-3">
                    <p className="text-xs text-[var(--text-secondary)]">
                      {project.images[activeSlide].caption}
                    </p>
                    {project.images.length > 1 && (
                      <div className="flex items-center gap-1.5">
                        {project.images.map((img, i) => (
                          <button
                            key={img.src}
                            type="button"
                            onClick={() => setActiveSlide(i)}
                            aria-label={`View screenshot ${i + 1}`}
                            className={`h-2 rounded-full transition-all ${
                              i === activeSlide
                                ? 'w-6 bg-[var(--accent-cherry)]'
                                : 'w-2 bg-[var(--glass-border-strong)] hover:bg-[var(--accent-brown)]'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            )}

            {/* Case Study Metrics Strip */}
            {project.metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-3.5 py-3 text-center sm:text-left"
                  >
                    <p className="font-serif-editorial text-xl font-normal italic leading-tight text-[var(--text-primary)] sm:text-2xl">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Case Study Summary & Highlights */}
            <div className="mt-6 grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Overview &amp; Engineering Highlights
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                {/* Challenge & Solution Mini Case Study */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-3.5">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cherry)]">
                      Challenge
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-3.5">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cherry)]">
                      Solution
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cherry)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-5">
                <div>
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Tech Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--btn-primary-text)] transition-transform hover:scale-[1.02]"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="liquid-glass-pill inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-transform hover:scale-[1.02]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>View Source</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
