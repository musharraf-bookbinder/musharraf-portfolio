import { useState, useEffect, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { Timeline } from './components/Timeline';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ProjectsExplorer } from './components/ProjectsExplorer';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { ExplorationProgress } from './components/ExplorationProgress';
import { LinkedinIcon } from './components/LinkedinIcon';
import { GithubIcon } from './components/GithubIcon';

const EngineeringLab = lazy(() =>
  import('./components/EngineeringLab').then((m) => ({ default: m.EngineeringLab }))
);
const Terminal = lazy(() =>
  import('./components/Terminal').then((m) => ({ default: m.Terminal }))
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);
import {
  fetchProfile,
  fetchExperiences,
  fetchProjects,
  fetchSkills,
  fetchAchievements,
  fetchEducation,
  checkApiHealth,
  fallbackProfile,
  fallbackExperiences,
  fallbackProjects,
  fallbackSkills,
  fallbackAchievements,
  fallbackEducation,
} from './services/api';
import type {
  ProfileInfo,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
  AchievementItem,
  EducationItem,
} from './types';
import { Mail, Cpu, Sparkles } from 'lucide-react';

export function App() {
  const [profile, setProfile] = useState<ProfileInfo>(fallbackProfile);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(fallbackExperiences);
  const [projects, setProjects] = useState<ProjectItem[]>(fallbackProjects);
  const [skills, setSkills] = useState<SkillCategory[]>(fallbackSkills);
  const [achievements, setAchievements] = useState<AchievementItem[]>(fallbackAchievements);
  const [education, setEducation] = useState<EducationItem[]>(fallbackEducation);
  const [apiOnline, setApiOnline] = useState<boolean>(false);

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Exploration progress state
  const [exploredSections, setExploredSections] = useState<Set<string>>(new Set(['hero']));
  const [hasEnteredExperience, setHasEnteredExperience] = useState(false);
  const [easterEggActive, setEasterEggActive] = useState(false);

  // Load data from ASP.NET Core API in parallel on mount
  useEffect(() => {
    const loadData = async () => {
      const [healthy, p, exp, proj, sk, ach, ed] = await Promise.all([
        checkApiHealth(),
        fetchProfile(),
        fetchExperiences(),
        fetchProjects(),
        fetchSkills(),
        fetchAchievements(),
        fetchEducation(),
      ]);
      setApiOnline(healthy);
      setProfile(p);
      setExperiences(exp);
      setProjects(proj);
      setSkills(sk);
      setAchievements(ach);
      setEducation(ed);
    };
    loadData();
  }, []);

  // Global Cmd/Ctrl+K shortcut to toggle Command Palette
  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  // Listen to active scroll section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'experience', 'skills', 'projects', 'lab', 'terminal', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const s of sections) {
        const elem = document.getElementById(s);
        if (elem) {
          const top = elem.offsetTop;
          const height = elem.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(s);
            setExploredSections((prev) => {
              if (!prev.has(s)) {
                const updated = new Set(prev);
                updated.add(s);
                return updated;
              }
              return prev;
            });
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Konami Code Easter Egg Listener
  useEffect(() => {
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
    let sequenceIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiSequence[sequenceIndex]) {
        sequenceIndex++;
        if (sequenceIndex === konamiSequence.length) {
          setEasterEggActive(true);
          sequenceIndex = 0;
          setTimeout(() => setEasterEggActive(false), 5000);
        }
      } else {
        sequenceIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-ink-950 text-slate-100 selection:bg-copper-500/30 selection:text-copper-200 font-sans">
      {/* Custom Contextual Cursor Tracker */}
      <CustomCursor />

      {/* Fixed Header */}
      <Header
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenResume={() => setIsResumeModalOpen(true)}
        activeSection={activeSection}
        apiOnline={apiOnline}
      />

      {/* Exploration Bar below Header */}
      <div className="pt-[68px]">
        <ExplorationProgress exploredSections={exploredSections} activeSection={activeSection} />
      </div>

      {/* Secret Konami Easter Egg Notification */}
      {easterEggActive && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-xl bg-copper-500 text-white font-mono text-xs font-bold shadow-lg flex items-center gap-2 border border-copper-300 animate-bounce motion-reduce:animate-none">
          <Sparkles className="w-4 h-4" />
          <span>KONAMI OVERRIDE UNLOCKED! Secret Developer Mode Active!</span>
        </div>
      )}

      {/* Main Content Sections with Hybrid Light / Dark Progression */}
      <main>
        <Hero
          profile={profile}
          onOpenResume={() => setIsResumeModalOpen(true)}
          onEnterExperience={() => setHasEnteredExperience(true)}
          hasEnteredExperience={hasEnteredExperience}
        />
        <AboutSection profile={profile} />
        <Timeline experiences={experiences} education={education} achievements={achievements} />
        <SkillsMatrix skillCategories={skills} />
        <ProjectsExplorer projects={projects} />
        <Suspense fallback={<div className="py-24 text-center font-mono text-xs text-slate-400">Loading diagnostic modules...</div>}>
          <EngineeringLab />
          <Terminal
            profile={profile}
            projects={projects}
            experiences={experiences}
            skills={skills}
            achievements={achievements}
            education={education}
          />
        </Suspense>
        <ContactSection profile={profile} />
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-steel-800 bg-ink-950 font-mono text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-copper-400" />
            <span className="text-white font-bold">Mohamed Musharraf Bookbinder</span>
            <span className="text-slate-400">| Senior Full Stack .NET Engineer</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={profile.linkedInUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="LINKEDIN"
              className="hover:text-copper-400 flex items-center gap-1.5 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded px-1 active:opacity-80"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-400" /> LinkedIn
            </a>
            {profile.gitHubUrl && (
              <a
                href={profile.gitHubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                className="hover:text-copper-400 flex items-center gap-1.5 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded px-1 active:opacity-80"
              >
                <GithubIcon className="w-4 h-4 text-slate-300" /> GitHub
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              data-cursor="EMAIL"
              className="hover:text-copper-400 flex items-center gap-1.5 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded px-1 active:opacity-80"
            >
              <Mail className="w-4 h-4 text-copper-400" /> Email
            </a>
          </div>

          <div className="text-slate-400">
            Engineered with <strong className="text-copper-400">ASP.NET Core 9 API</strong> & <strong className="text-cobalt-400">React TypeScript</strong>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <Suspense fallback={null}>
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
          onOpenResume={() => setIsResumeModalOpen(true)}
        />

        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
          profile={profile}
          experiences={experiences}
          education={education}
        />
      </Suspense>
    </div>
  );
}

export default App;
