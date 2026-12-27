import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'pill';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState('');

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const ringX = useSpring(dotX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(dotY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const updateCursorFromTarget = (target: HTMLElement | null) => {
      if (!target) {
        setVariant('default');
        setLabel('');
        return;
      }

      const cursorEl = target.closest<HTMLElement>('[data-cursor]');
      if (cursorEl?.dataset.cursor) {
        setVariant('pill');
        setLabel(cursorEl.dataset.cursor);
        return;
      }

      const interactive = target.closest('a, button, [role="button"], input, textarea, select');
      if (interactive) {
        setVariant('pointer');
        setLabel('');
      } else {
        setVariant('default');
        setLabel('');
      }
    };

    const handleMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      setVisible(true);
      updateCursorFromTarget(e.target as HTMLElement | null);
    };

    const handleScroll = () => {
      const x = dotX.get();
      const y = dotY.get();
      if (x < 0 || y < 0) return;
      const el = document.elementFromPoint(x, y) as HTMLElement | null;
      updateCursorFromTarget(el);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [dotX, dotY]);

  if (!enabled) return null;

  return (
    <>
      {/* Trailing iOS Liquid Glass Halo / Contextual Pill */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.86 : 1,
          width: variant === 'pill' ? 'auto' : variant === 'pointer' ? 46 : 34,
          height: variant === 'pill' ? 32 : variant === 'pointer' ? 46 : 34,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className={`pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full border backdrop-blur-md ${
          variant === 'pill'
            ? 'border-[var(--accent-cherry)]/60 bg-[var(--glass-bg-strong)] px-3.5 shadow-[0_8px_24px_var(--accent-cherry-glow)]'
            : variant === 'pointer'
              ? 'border-[var(--accent-cherry)]/65 bg-[var(--accent-cherry-soft)] shadow-[0_0_20px_var(--accent-cherry-glow)]'
              : 'border-[var(--glass-border-strong)] bg-[var(--glass-bg-subtle)]'
        }`}
      >
        <AnimatePresence mode="wait">
          {variant === 'pill' && label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.14 }}
              className="whitespace-nowrap font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Instant Precision Inner Cherry Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && variant !== 'pill' ? 1 : 0,
          scale: pressed ? 1.6 : variant === 'pointer' ? 0.65 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="pointer-events-none fixed left-0 top-0 z-[10000] h-2 w-2 rounded-full bg-[var(--accent-cherry)] shadow-[0_0_12px_var(--accent-cherry-glow)]"
      />
    </>
  );
}
