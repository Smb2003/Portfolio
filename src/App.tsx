import { useCallback, useMemo, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { PROJECTS, type ProjectItem } from './data/portfolioData';
import { getAdjacentProjectId } from './utils/portfolioFilters';

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const activeProject: ProjectItem | null = useMemo(() => {
    if (!activeProjectId) return null;
    return PROJECTS.find((item) => item.id === activeProjectId) ?? null;
  }, [activeProjectId]);

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!activeProjectId) return;
      const nextId = getAdjacentProjectId(PROJECTS, activeProjectId, direction);
      if (nextId) {
        setActiveProjectId(nextId);
      }
    },
    [activeProjectId]
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      <main>
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <ProjectsSection onSelectProject={(project) => setActiveProjectId(project.id)} />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        onNavigate={handleNavigateProject}
      />

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
