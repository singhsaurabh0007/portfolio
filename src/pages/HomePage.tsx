import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { CodingSection } from '../components/sections/CodingSection';
import { GitHubActivitySection } from '../components/sections/GitHubActivitySection';
import { EducationAchievementsSection } from '../components/sections/EducationAchievementsSection';
import { LearningSection } from '../components/sections/LearningSection';
import { ContactSection } from '../components/sections/ContactSection';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <CodingSection />
      <GitHubActivitySection />
      <EducationAchievementsSection />
      <LearningSection />
      <ContactSection />
    </main>
  );
}
