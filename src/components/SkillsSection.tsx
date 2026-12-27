import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Orbit, Pause, Play, Sparkles } from 'lucide-react';
import { SKILLS, type SkillCategory, type SkillItem } from '@/data/portfolio';
import { SkillIcon } from '@/components/SkillIcons';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Frontend',
  'UI & Styling',
  'State & Testing',
  'Tools & AI',
];

const ORBIT_CONFIG = {
  1: { rx: 195, ry: 96, speed: 0.11, direction: 1, tiltDeg: -7 },
  2: { rx: 308, ry: 146, speed: 0.075, direction: -1, tiltDeg: 6 },
  3: { rx: 420, ry: 196, speed: 0.05, direction: 1, tiltDeg: -4 },
} as const;

export function SkillsSection() {
  const [selected, setSelected] = useState<SkillCategory>('All');
  const [paused, setPaused] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0 });
  const [time, setTime] = useState(0);
  const [scaleFactor, setScaleFactor] = useState(1);

  const stageRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const hoveredRef = useRef(false);

  pausedRef.current = paused;
  hoveredRef.current = Boolean(hoveredSkill);

  const filteredSkills = useMemo(
    () => SKILLS.filter((s) => selected === 'All' || s.category === selected),
    [selected],
  );

  // Scale orbital radii smoothly across desktop and mobile viewports
  useEffect(() => {
    const updateScale = () => {
      const width = stageRef.current?.clientWidth ?? window.innerWidth;
      if (width < 420) setScaleFactor(0.39);
      else if (width < 580) setScaleFactor(0.54);
      else if (width < 780) setScaleFactor(0.72);
      else if (width < 940) setScaleFactor(0.86);
      else setScaleFactor(1);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  // 60fps planetary orbital clock (respects prefers-reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!pausedRef.current && !hoveredRef.current) {
        setTime((prev) => prev + dt);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Distribute each orbit's planets evenly around 2π
  const positionedSkills = useMemo(() => {
    const grouped: Record<1 | 2 | 3, SkillItem[]> = { 1: [], 2: [], 3: [] };
    SKILLS.forEach((s) => grouped[s.orbit].push(s));

    return ([1, 2, 3] as const).flatMap((orbitNum) => {
      const list = grouped[orbitNum];
      return list.map((skill, idx) => ({
        skill,
        baseAngle: (idx / list.length) * Math.PI * 2 + orbitNum * 0.7,
      }));
    });
  }, []);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setStageTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:scroll-mt-28 sm:px-8 sm:py-28"
    >
      {/* Subtle planetary radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[480px] w-[780px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, var(--orb-3) 0%, var(--orb-1) 46%, transparent 74%)',
        }}
      />

      {/* Section Header */}
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-3 inline-flex items-center gap-2.5">
          <span className="font-mono-tech text-xs font-medium tracking-[0.18em] text-[var(--accent-cherry)]">
            03
          </span>
          <span className="h-[1px] w-7 bg-[var(--glass-border-strong)]" />
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Skills
          </span>
        </div>

        <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          An orbiting system of{' '}
          <span className="font-serif-editorial font-normal italic">frontend</span> craft
        </h2>
        <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
          Hover any planet to pause its orbit, or filter by discipline to spotlight specific tools.
        </p>

        {/* iOS Segmented Category Filter Pills + Orbit Pause Toggle */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <div className="liquid-glass-pill inline-flex flex-wrap justify-center gap-1 rounded-full p-1.5">
            {CATEGORIES.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelected(category)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="liquid-glass-strong absolute inset-0 -z-10 rounded-full"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? 'Play orbit animation' : 'Pause orbit animation'}
            className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cherry)]/45 hover:text-[var(--text-primary)]"
          >
            {paused ? <Play className="h-3.5 w-3.5 text-[var(--accent-cherry)]" /> : <Pause className="h-3.5 w-3.5 text-[var(--accent-cherry)]" />}
            <span>{paused ? 'Play Orbit' : 'Pause Orbit'}</span>
          </button>
        </div>
      </div>

      {/* 3D Orbital Planetary Solar System Stage */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMove}
        onMouseLeave={() => {
          setStageTilt({ rx: 0, ry: 0 });
          setHoveredSkill(null);
        }}
        data-cursor="Orbit"
        className="relative mx-auto mt-8 flex h-[340px] w-full max-w-[980px] items-center justify-center overflow-visible sm:mt-10 sm:h-[460px] md:h-[520px] lg:h-[560px]"
        style={{ perspective: '1100px' }}
      >
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{
            transform: `rotateX(${stageTilt.rx}deg) rotateY(${stageTilt.ry}deg)`,
            transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Elliptical 3D Orbit Ring Tracks */}
          {([1, 2, 3] as const).map((orbitNum) => {
            const cfg = ORBIT_CONFIG[orbitNum];
            const w = cfg.rx * 2 * scaleFactor;
            const h = cfg.ry * 2 * scaleFactor;
            return (
              <div
                key={orbitNum}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-dashed"
                style={{
                  width: `${w}px`,
                  height: `${h}px`,
                  borderColor:
                    orbitNum === 1
                      ? 'var(--accent-cherry-glow)'
                      : 'var(--glass-border-strong)',
                  opacity: orbitNum === 1 ? 0.8 : 0.5,
                  transform: `translate(-50%, -50%) rotate(${cfg.tiltDeg}deg)`,
                }}
              />
            );
          })}

          {/* Central Liquid Glass Solar Core */}
          <div
            className="liquid-glass-strong relative z-30 flex h-20 w-20 flex-col items-center justify-center rounded-full px-2 text-center shadow-2xl sm:h-28 sm:w-28"
            style={{
              boxShadow:
                '0 0 60px var(--accent-cherry-glow), inset 0 1px 2px var(--glass-highlight)',
            }}
          >
            <Orbit className="h-4 w-4 text-[var(--accent-cherry)] sm:h-5 sm:w-5" />
            <span className="mt-1 line-clamp-1 font-serif-editorial text-base italic leading-none text-[var(--text-primary)] sm:text-lg">
              {hoveredSkill ? hoveredSkill.name : selected === 'All' ? 'Skills' : selected}
            </span>
            <span className="mt-1 font-mono-tech text-[8px] uppercase tracking-widest text-[var(--text-muted)] sm:text-[9px]">
              {hoveredSkill
                ? hoveredSkill.category
                : `${filteredSkills.length} ${filteredSkills.length === 1 ? 'Tool' : 'Tools'}`}
            </span>
          </div>

          {/* Orbiting Official-Logo Skill Planets */}
          {positionedSkills.map(({ skill, baseAngle }) => {
            const cfg = ORBIT_CONFIG[skill.orbit];
            const angle = baseAngle + time * cfg.speed * cfg.direction;
            const tiltRad = (cfg.tiltDeg * Math.PI) / 180;

            const rawX = cfg.rx * scaleFactor * Math.cos(angle);
            const rawY = cfg.ry * scaleFactor * Math.sin(angle);

            // Apply elliptical plane tilt
            const x = rawX * Math.cos(tiltRad) - rawY * Math.sin(tiltRad);
            const y = rawX * Math.sin(tiltRad) + rawY * Math.cos(tiltRad);

            // Depth 0 (far back) -> 1 (front foreground)
            const depth = (Math.sin(angle) + 1) / 2;
            const depthScale = 0.78 + depth * 0.30;
            const zIndex = Math.round(10 + depth * 40);

            const isMatched = selected === 'All' || skill.category === selected;
            const isHovered = hoveredSkill?.name === skill.name;
            const planetOpacity = !isMatched
              ? 0.2
              : isHovered
                ? 1
                : 0.62 + depth * 0.38;

            return (
              <button
                key={skill.name}
                type="button"
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                onFocus={() => setHoveredSkill(skill)}
                onBlur={() => setHoveredSkill(null)}
                style={{
                  transform: `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(isHovered ? 1.16 : depthScale).toFixed(3)})`,
                  zIndex: isHovered ? 60 : zIndex,
                  opacity: planetOpacity,
                }}
                className="group absolute left-1/2 top-1/2 transition-opacity duration-300 focus:outline-none"
              >
                <span
                  className={`liquid-glass flex items-center gap-2 rounded-full px-2.5 py-1.5 sm:px-3.5 sm:py-2 ${
                    isHovered
                      ? 'border-[var(--accent-cherry)] shadow-[0_0_24px_var(--accent-cherry-glow)]'
                      : ''
                  }`}
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--glass-border)] sm:h-7 sm:w-7"
                    style={{
                      background: `radial-gradient(circle, ${skill.accent}28 0%, transparent 75%)`,
                    }}
                  >
                    <SkillIcon id={skill.logo} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                  <span className="whitespace-nowrap text-[11px] font-semibold text-[var(--text-primary)] sm:text-xs">
                    {skill.name}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Official-Logo Quick Legend Strip underneath for effortless scanning */}
      <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2">
        {filteredSkills.map((skill) => (
          <button
            key={skill.name}
            type="button"
            onMouseEnter={() => setHoveredSkill(skill)}
            onMouseLeave={() => setHoveredSkill(null)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-all ${
              hoveredSkill?.name === skill.name
                ? 'border-[var(--accent-cherry)] bg-[var(--accent-cherry-soft)] text-[var(--text-primary)]'
                : 'border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--glass-border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            <SkillIcon id={skill.logo} className="h-3.5 w-3.5" />
            <span>{skill.name}</span>
          </button>
        ))}
        <span className="ml-1 inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--text-muted)]">
          <Sparkles className="h-3 w-3 text-[var(--accent-cherry)]" />
          + AI-Assisted Workflows
        </span>
      </div>
    </section>
  );
}
