import { useEffect, useState } from 'react';

export function AmbientBackdrop() {
  const [cursor, setCursor] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;

    let rafId = 0;
    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setCursor({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural dot-grid in upper-right corner (Marsh UX inspiration) */}
      <div
        className="dot-grid-subtle absolute right-0 top-0 h-[520px] w-[520px] opacity-40"
        style={{
          maskImage: 'radial-gradient(circle at top right, black 10%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(circle at top right, black 10%, transparent 72%)',
        }}
      />

      {/* Ambient refractive orbs so Liquid Glass surfaces genuinely bend warm & cool hues */}
      <div
        className="animate-orb-slow absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full blur-[110px]"
        style={{ background: 'var(--orb-1)' }}
      />
      <div
        className="animate-orb-slower absolute right-[-10%] top-[22%] h-[460px] w-[460px] rounded-full blur-[120px]"
        style={{ background: 'var(--orb-2)' }}
      />
      <div
        className="animate-orb-slow absolute bottom-[8%] left-[18%] h-[380px] w-[380px] rounded-full blur-[130px]"
        style={{ background: 'var(--orb-3)' }}
      />

      {/* Brittany Chiang–inspired subtle cursor spotlight */}
      <div
        className="fixed inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(560px circle at ${cursor.x}px ${cursor.y}px, var(--spotlight-color), transparent 70%)`,
        }}
      />
    </div>
  );
}
