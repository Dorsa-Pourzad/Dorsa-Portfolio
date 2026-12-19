import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { assetUrl } from '@/utils/assetUrl';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28"
    >
      {/* iOS Dynamic Island Toast on Copy */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 460, damping: 30 }}
            className="liquid-glass-strong fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2.5 shadow-2xl"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-cherry)] text-[#F6F1E9]">
              <Check className="h-3 w-3" />
            </span>
            <span className="text-xs font-medium text-[var(--text-primary)]">
              Email copied to clipboard
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Contact + About Liquid Glass Bento with Perched Sitting Character */}
      <div className="relative mt-28 sm:mt-36">
        {/* Sitting Character perched flush on the top-right edge of the Contact Liquid Glass card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="group/char pointer-events-auto absolute -top-[182px] right-0 z-20 select-none sm:-top-[228px] sm:right-2"
        >
          {/* Playful iOS Liquid Glass Speech Bubble on Hover */}
          <div className="liquid-glass-strong pointer-events-none absolute -left-28 top-8 hidden rounded-2xl rounded-br-sm px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)] opacity-0 shadow-lg transition-all duration-300 group-hover/char:-translate-y-1 group-hover/char:opacity-100 sm:block">
            Say hi! <span className="text-[var(--accent-cherry)]">✦</span>
          </div>

          <motion.img
            src={assetUrl('/images/character-sitting.png')}
            alt="Dorsa's character sitting on the contact card"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-auto w-[136px] drop-shadow-[0_18px_28px_rgba(7,11,21,0.48)] transition-transform duration-300 group-hover/char:scale-[1.03] sm:w-[172px]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass relative overflow-hidden rounded-[32px] p-7 sm:p-11"
        >
        {/* Subtle dark cherry ambient sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full blur-[90px]"
          style={{ background: 'var(--accent-cherry-glow)' }}
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          {/* Left: CTA & Interactive Email Copy */}
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="font-mono-tech text-xs font-medium tracking-[0.18em] text-[var(--accent-cherry)]">
                04
              </span>
              <span className="h-[1px] w-7 bg-[var(--glass-border-strong)]" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Let&apos;s Collaborate
              </span>
            </div>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Have a product or role in mind?{' '}
              <span className="font-serif-editorial font-normal italic">Let&apos;s talk.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              I&apos;m open to frontend engineering roles, thoughtful web products, and creative
              freelance collaborations.
            </p>

            {/* Interactive Email Copy Pill + Direct Mailto */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-semibold text-[var(--btn-primary-text)] shadow-lg transition-all hover:scale-[1.02] hover:bg-[var(--btn-primary-hover)] active:scale-[0.98]"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
                <span className="ml-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/10 dark:bg-black/15">
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </span>
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:scale-[1.02] hover:border-[var(--accent-cherry)]/45"
              >
                <span>Send Email</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--accent-cherry)]" />
              </a>
            </div>
          </div>

          {/* Right: Education, Languages & Socials Mini Glass Cards */}
          <div className="space-y-3">
            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                <GraduationCap className="h-4 w-4 text-[var(--accent-cherry)]" />
                <span className="font-mono-tech uppercase tracking-wider">Education</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                {PROFILE.education.degree}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {PROFILE.education.school} · {PROFILE.education.period}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                <Languages className="h-4 w-4 text-[var(--accent-cherry)]" />
                <span className="font-mono-tech uppercase tracking-wider">Languages</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {PROFILE.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-1 text-xs text-[var(--text-primary)]"
                  >
                    {lang.name}{' '}
                    <span className="text-[var(--text-muted)]">· {lang.level}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-4 py-3.5 transition-all hover:border-[var(--accent-cherry)]/45"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                  <Github className="h-4 w-4" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cherry)]" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-4 py-3.5 transition-all hover:border-[var(--accent-cherry)]/45"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cherry)]" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
      </div>

      {/* Minimal Hairline Bottom Bar */}
      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--glass-border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. Crafted with React, TypeScript &amp; Liquid
          Glass.
        </p>
        <p className="font-mono-tech text-[11px]">
          {PROFILE.location} · Handcrafted with Liquid Glass
        </p>
      </div>
    </footer>
  );
}
