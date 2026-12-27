import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Box, Clock, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { assetUrl } from '@/utils/assetUrl';

interface HeroSectionProps {
  onOpen3D: () => void;
}

function useTypingCycle(phrases: string[], typingMs = 68, deletingMs = 36, pauseMs = 1700) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];

    if (!deleting && charCount === current.length) {
      const pause = window.setTimeout(() => setDeleting(true), pauseMs);
      return () => window.clearTimeout(pause);
    }

    if (deleting && charCount === 0) {
      setDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = window.setTimeout(
      () => {
        setCharCount((prev) => prev + (deleting ? -1 : 1));
      },
      deleting ? deletingMs : typingMs,
    );

    return () => window.clearTimeout(timeout);
  }, [charCount, deleting, phraseIndex, phrases, typingMs, deletingMs, pauseMs]);

  return phrases[phraseIndex].slice(0, charCount);
}

function useTehranTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        setTime(
          new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Tehran',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(now),
        );
      } catch {
        setTime('--:--');
      }
    };
    format();
    const timer = window.setInterval(format, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

/**
 * 2.5D Layered Waving Character perched on the left Hero availability pill (Option B).
 * The raised hand is rigged as a separate layer behind the knit sleeve cuff so
 * the wrist pivots smoothly in a realistic wave gesture.
 */
function WavingHeroCharacter() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group/wave pointer-events-auto relative mb-[-7px] ml-4 inline-block select-none sm:ml-5"
    >
      {/* Compact frosted "Hi!" Glass Speech Bubble beside waving hand */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 4 }}
        animate={{ opacity: 1, scale: 1, y: [0, -2.5, 0] }}
        transition={{
          opacity: { duration: 0.45, delay: 0.55 },
          scale: { duration: 0.45, delay: 0.55 },
          y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="liquid-glass-strong pointer-events-none absolute left-[92%] top-3 z-30 w-max whitespace-nowrap rounded-2xl rounded-bl-sm px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[var(--text-primary)] shadow-md"
      >
        Hi! <span className="text-[var(--accent-cherry)]">✦</span>
      </motion.div>

      {/* 2.5D Layered Character Container (exact 749:916 aspect ratio) */}
      <div className="relative w-[92px] drop-shadow-[0_12px_20px_rgba(7,11,21,0.42)] sm:w-[106px]">
        {/* Back Layer: Silky, gentle wrist-pivoted waving hand tucked behind knit cuff */}
        <motion.img
          src={assetUrl('/images/character-peeking-hand.png')}
          alt=""
          aria-hidden="true"
          animate={{
            rotate: [0, 9.5, -5.5, 8, -3.5, 0],
          }}
          transition={{
            duration: 3.4,
            times: [0, 0.2, 0.42, 0.64, 0.84, 1],
            repeat: Infinity,
            repeatDelay: 1.6,
            ease: [0.42, 0, 0.58, 1],
          }}
          style={{ transformOrigin: '84.8% 62.6%' }}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />

        {/* Front Layer: Stationary Body + Intact Knit Cuff covering the wrist seam */}
        <img
          src={assetUrl('/images/character-peeking-body.png')}
          alt="Dorsa's character waving hello"
          className="relative z-20 block h-auto w-full"
        />
      </div>
    </motion.div>
  );
}

/**
 * Larger, clean right-hand Liquid Glass Profile Bento Card.
 */
function HeroStage({ onOpen3D }: { onOpen3D: () => void }) {
  const tehranTime = useTehranTime();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="liquid-glass liquid-glass-interactive relative overflow-hidden rounded-[32px] p-6 sm:p-8 lg:ml-auto lg:w-full lg:max-w-[500px]"
    >
      {/* Subtle cherry specular corner accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl"
        style={{ background: 'var(--accent-cherry-glow)' }}
      />

      {/* Top iOS Status Row */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-cherry)] shadow-[0_0_10px_var(--accent-cherry-glow)]" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Profile · v1.0
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]">
          <Clock className="h-3 w-3 text-[var(--accent-cherry)]" />
          {tehranTime || 'Tehran'} IRST
        </span>
      </div>

      {/* Larger Portrait & Identity */}
      <div className="flex items-center gap-5">
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[26px] ring-1 ring-[var(--glass-border-strong)] shadow-xl sm:h-32 sm:w-32">
          <img
            src={PROFILE.avatarPath}
            alt={PROFILE.name}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/25" />
        </div>

        <div className="min-w-0">
          <p className="font-serif-editorial text-3xl leading-tight text-[var(--text-primary)] sm:text-[34px]">
            {PROFILE.name}
          </p>
          <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)] sm:text-[15px]">
            {PROFILE.role}
          </p>
          <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-cherry)]" />
            {PROFILE.location}
          </p>
        </div>
      </div>

      {/* Mini Bento Metrics */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-4">
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Core Focus
          </span>
          <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
            React · TS · Next.js
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-4">
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Craft Style
          </span>
          <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
            Clean UI &amp; 3D Web
          </p>
        </div>
      </div>

      {/* Interactive 3D Quick-Launch Widget */}
      <button
        type="button"
        onClick={onOpen3D}
        data-cursor="3D Studio"
        className="group mt-3.5 flex w-full items-center justify-between rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-4 py-3.5 text-left transition-all hover:border-[var(--accent-cherry)]/50 hover:bg-[var(--accent-cherry-soft)]"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-cherry-soft)] text-[var(--accent-cherry)] transition-transform duration-300 group-hover:scale-105">
            <Box className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              Interactive 3D Showroom
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Inspect 1924 Ford Model T in real time
            </p>
          </div>
        </div>
        <ArrowDownRight className="h-4 w-4 text-[var(--text-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cherry)]" />
      </button>

      {/* Subtle signature footer */}
      <div className="mt-5 flex items-center justify-between border-t border-[var(--glass-border)] pt-3.5 text-[11px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-[var(--accent-cherry)]" />
          Crafted for Speed &amp; Clarity
        </span>
        <span className="font-mono-tech text-[10px] opacity-75">Interactive 3D &amp; UI</span>
      </div>
    </motion.div>
  );
}

export function HeroSection({ onOpen3D }: HeroSectionProps) {
  const typedText = useTypingCycle(PROFILE.typingPhrases);

  return (
    <section
      id="home"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 pt-28 sm:scroll-mt-28 sm:px-8 sm:pb-28 sm:pt-36 lg:px-10"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20 xl:gap-28">
        {/* Left: Option B Waving Character + Editorial Typing Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Option B: Smaller Waving Character resting right on top of the Availability Pill */}
          <div className="mb-7 flex flex-col items-start">
            <WavingHeroCharacter />
            <div className="liquid-glass-pill relative z-20 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-cherry)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-cherry)]" />
              </span>
              <span className="text-xs font-medium tracking-wide text-[var(--text-secondary)]">
                {PROFILE.availability}
              </span>
            </div>
          </div>

          {/* Fixed min-height headline container prevents layout shift during typing */}
          <h1 className="min-h-[126px] text-4xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--text-primary)] sm:min-h-[158px] sm:text-5xl lg:min-h-[176px] lg:text-[56px]">
            Hi, I&apos;m{' '}
            <span className="font-serif-editorial font-normal italic text-[var(--text-primary)]">
              Dorsa
            </span>
            <span className="text-[var(--accent-cherry)]">.</span>
            <br />
            <span className="text-[var(--text-secondary)]">I build interfaces that </span>
            <span className="font-serif-editorial font-normal italic text-[var(--text-primary)]">
              {typedText}
            </span>
            <span
              aria-hidden="true"
              className="animate-caret ml-0.5 inline-block h-[0.88em] w-[3px] translate-y-[0.08em] rounded-full bg-[var(--accent-cherry)]"
            />
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
            {PROFILE.bio}
          </p>

          {/* Paired iOS Pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--btn-primary-text)] shadow-lg transition-all hover:scale-[1.02] hover:bg-[var(--btn-primary-hover)] active:scale-[0.98]"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:scale-[1.02] hover:border-[var(--accent-cherry)]/40 active:scale-[0.98]"
            >
              <span>Get in Touch</span>
            </a>

            <button
              type="button"
              onClick={onOpen3D}
              data-cursor="3D Studio"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-cherry)]/35 bg-[var(--accent-cherry-soft)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-cherry)] transition-all hover:scale-[1.02] hover:border-[var(--accent-cherry)]/65 active:scale-[0.98]"
            >
              <Box className="h-3.5 w-3.5" />
              <span>Preview 3D Project</span>
            </button>
          </div>
        </motion.div>

        {/* Right: Larger, Clean Liquid Glass Profile Card */}
        <HeroStage onOpen3D={onOpen3D} />
      </div>
    </section>
  );
}
