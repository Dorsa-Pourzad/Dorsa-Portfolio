import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { AmbientBackdrop } from '@/components/AmbientBackdrop';
import { ContactFooter } from '@/components/ContactFooter';
import { CustomCursor } from '@/components/CustomCursor';
import { ExperienceSection } from '@/components/ExperienceSection';
import { GlassNav } from '@/components/GlassNav';
import { HeroSection } from '@/components/HeroSection';
import { ProjectModal } from '@/components/ProjectModal';
import { ProjectsSection } from '@/components/ProjectsSection';
import { SkillsSection } from '@/components/SkillsSection';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import { useTheme } from '@/hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const open3DProject = () => {
    const carProject = PROJECTS.find((p) => p.is3D);
    if (carProject) {
      setSelectedProject(carProject);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen selection:bg-[var(--accent-cherry)] selection:text-[#F6F1E9]">
        <CustomCursor />

        {/* Subtle dark cherry scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[var(--accent-brown)] via-[var(--accent-cherry)] to-[var(--accent-cream)]"
        />

        <AmbientBackdrop />
        <GlassNav theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <HeroSection onOpen3D={open3DProject} />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ExperienceSection />
          <SkillsSection />
        </main>

        <ContactFooter />

        <ProjectModal
          project={selectedProject}
          theme={theme}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
