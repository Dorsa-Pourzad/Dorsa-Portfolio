import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase } from 'lucide-react';
import { EXPERIENCES } from '@/data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:scroll-mt-28 sm:px-8 sm:py-24"
    >
      {/* Section Header */}
      <div className="mb-16 max-w-2xl">
        <div className="mb-3 flex items-center gap-2.5">
          <span className="font-mono-tech text-xs font-medium tracking-[0.18em] text-[var(--accent-cherry)]">
            02
          </span>
          <span className="h-[1px] w-8 bg-[var(--glass-border-strong)]" />
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Work Experience
          </span>
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Where I&apos;ve{' '}
          <span className="font-serif-editorial font-normal italic">shipped</span> real products
        </h2>
      </div>

      {/* SinaSho-inspired Centered Vertical Spine Timeline with Alternating Liquid Glass Cards */}
      <div className="relative">
        {/* Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-4 top-4 w-[1.5px] bg-gradient-to-b from-[var(--accent-cherry)]/60 via-[var(--glass-border-strong)] to-transparent md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-10 md:space-y-14">
          {EXPERIENCES.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 items-start md:grid-cols-2 md:gap-12"
              >
                {/* Timeline Center Node */}
                <div
                  aria-hidden="true"
                  className="absolute left-4 top-6 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--bg-canvas)] shadow-md md:left-1/2"
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full ${
                      exp.isCurrent
                        ? 'bg-[var(--accent-cherry-soft)] text-[var(--accent-cherry)] ring-1 ring-[var(--accent-cherry)]/50'
                        : 'bg-[var(--glass-bg-strong)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Briefcase className="h-3 w-3" />
                  </span>
                </div>

                {/* Opposite-side Date Label (Desktop) */}
                <div
                  className={`hidden pt-7 md:flex ${
                    isLeft ? 'md:order-2 md:justify-start' : 'md:order-1 md:justify-end'
                  }`}
                >
                  <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-tech text-xs text-[var(--text-secondary)]">
                    {exp.isCurrent && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cherry)]" />
                    )}
                    {exp.period}
                  </span>
                </div>

                {/* Experience Glass Card */}
                <div
                  className={`pl-12 md:pl-0 ${
                    isLeft ? 'md:order-1 md:pr-4' : 'md:order-2 md:pl-4'
                  }`}
                >
                  <article className="liquid-glass liquid-glass-interactive rounded-[26px] p-6 sm:p-7">
                    {/* Mobile Date Badge */}
                    <div className="mb-3 flex items-center justify-between gap-2 md:hidden">
                      <span className="font-mono-tech text-[11px] text-[var(--accent-cherry)]">
                        {exp.period}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold leading-snug text-[var(--text-primary)] sm:text-xl">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                          {exp.company}{' '}
                          <span className="text-[var(--text-muted)]">· {exp.companySubtitle}</span>
                        </p>
                      </div>

                      {exp.url && (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visit ${exp.company}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] transition-all hover:border-[var(--accent-cherry)]/50 hover:text-[var(--accent-cherry)]"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cherry)]/75"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
