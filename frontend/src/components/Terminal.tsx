import React, { useState, useRef, useEffect } from 'react';
import { CornerDownLeft, Trash2, Cpu } from 'lucide-react';
import type {
  ProfileInfo,
  ProjectItem,
  ExperienceItem,
  SkillCategory,
  AchievementItem,
  EducationItem,
} from '../types';

interface TerminalProps {
  profile: ProfileInfo;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  skills: SkillCategory[];
  achievements: AchievementItem[];
  education: EducationItem[];
}

interface CommandLog {
  id: number;
  command: string;
  output: React.ReactNode;
}

export const Terminal: React.FC<TerminalProps> = ({
  profile,
  projects,
  experiences,
  skills,
  achievements,
  education,
}) => {
  const [inputVal, setInputVal] = useState<string>('');
  const [history, setHistory] = useState<CommandLog[]>([
    {
      id: 1,
      command: 'whoami',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-copper-400 font-bold">Mohamed Musharraf Bookbinder</p>
          <p>Senior Full Stack Engineer (.NET 9, React, Node.js, Azure Cloud)</p>
          <p className="text-slate-400 text-xs">Surat, Gujarat, India | 5+ Years Experience</p>
        </div>
      ),
    },
    {
      id: 2,
      command: 'help',
      output: (
        <div className="space-y-1 text-slate-400 text-xs">
          <p className="text-copper-400 font-bold mb-1">Diagnostic Deck Commands:</p>
          <p><span className="text-copper-300 font-bold">whoami</span>       - Display candidate profile & summary</p>
          <p><span className="text-copper-300 font-bold">skills</span>       - List core technical stack & frameworks</p>
          <p><span className="text-copper-300 font-bold">projects</span>     - List enterprise projects & architecture</p>
          <p><span className="text-copper-300 font-bold">experience</span>   - Display career timeline & companies</p>
          <p><span className="text-copper-300 font-bold">education</span>    - Display academic credentials</p>
          <p><span className="text-copper-300 font-bold">achievements</span> - Display awards & recognition</p>
          <p><span className="text-copper-300 font-bold">contact</span>      - Display email, GitHub & LinkedIn</p>
          <p><span className="text-copper-300 font-bold">override</span>     - Execute secret system override</p>
          <p><span className="text-copper-300 font-bold">clear</span>        - Clear diagnostic screen</p>
        </div>
      ),
    },
  ]);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let outputNode: React.ReactNode = null;

    switch (cmd) {
      case 'whoami':
        outputNode = (
          <div className="space-y-1 text-slate-300">
            <p className="text-copper-400 font-bold">{profile.name}</p>
            <p>{profile.title} - {profile.subtitle}</p>
            <p className="text-slate-400 text-xs">{profile.summary}</p>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-2 text-slate-300">
            {skills.map((cat) => (
              <div key={cat.id}>
                <p className="text-copper-400 font-bold">{cat.categoryName}:</p>
                <p className="text-slate-300">{cat.skills.map((s) => s.name).join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-2 text-slate-300">
            {projects.map((p) => (
              <div key={p.id} className="border-l-2 border-copper-500 pl-3">
                <p className="text-copper-300 font-bold">{p.title}</p>
                <p className="text-xs text-slate-400">{p.tagline}</p>
                <p className="text-xs text-slate-500 font-mono">Stack: {p.technologies.join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'experience':
        outputNode = (
          <div className="space-y-2 text-slate-300">
            {experiences.map((exp, idx) => (
              <div key={exp.id}>
                <p className="text-copper-300 font-bold">{idx + 1}. {exp.role} - {exp.company}</p>
                <p className="text-xs text-slate-400">{exp.period} | {exp.technologies.join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'education':
        outputNode = (
          <div className="space-y-2 text-slate-300">
            {education.map((edu) => (
              <div key={edu.id}>
                <p className="text-copper-300 font-bold">{edu.degree} — {edu.institution}</p>
                <p className="text-xs text-slate-400">{edu.grade} | {edu.details}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'achievements':
        outputNode = (
          <div className="space-y-2 text-slate-300">
            {achievements.map((ach) => (
              <div key={ach.id}>
                <p className="text-copper-300 font-bold">{ach.title} ({ach.badgeText})</p>
                <p className="text-xs text-slate-400">{ach.organization} — {ach.description}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="space-y-1 text-slate-300">
            <p>Email: <a href={`mailto:${profile.email}`} className="text-copper-400 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded active:opacity-80">{profile.email}</a></p>
            <p>Phone: <span className="text-slate-300">{profile.phone}</span></p>
            <p>LinkedIn: <a href={profile.linkedInUrl} target="_blank" rel="noreferrer" className="text-blue-400 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded active:opacity-80">{profile.linkedInUrl}</a></p>
            {profile.gitHubUrl && (
              <p>GitHub: <a href={profile.gitHubUrl} target="_blank" rel="noreferrer" className="text-slate-200 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded active:opacity-80">{profile.gitHubUrl}</a></p>
            )}
          </div>
        );
        break;

      case 'override':
        outputNode = (
          <div className="p-3 rounded bg-copper-500/10 border border-copper-500/30 text-copper-400 font-mono text-xs space-y-1">
            <p className="font-bold">⚡ EASTER EGG UNLOCKED: OVERRIDE PROTOCOL ENABLED!</p>
            <p className="text-slate-300">"Premature optimization is the root of all evil — but query tuning SQL stored procedures is purely satisfying."</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'help':
        outputNode = (
          <div className="space-y-1 text-slate-400 text-xs">
            <p className="text-copper-400 font-bold mb-1">Diagnostic Deck Commands:</p>
            <p><span className="text-copper-300 font-bold">whoami</span>      - Display candidate profile & summary</p>
            <p><span className="text-copper-300 font-bold">skills</span>      - List core technical stack & frameworks</p>
            <p><span className="text-copper-300 font-bold">projects</span>    - List enterprise projects & architecture</p>
            <p><span className="text-copper-300 font-bold">experience</span>  - Display career timeline & companies</p>
            <p><span className="text-copper-300 font-bold">contact</span>     - Display email & LinkedIn channel</p>
            <p><span className="text-copper-300 font-bold">override</span>    - Execute secret system override</p>
            <p><span className="text-copper-300 font-bold">clear</span>       - Clear diagnostic screen</p>
          </div>
        );
        break;

      default:
        outputNode = (
          <p className="text-red-400 font-mono text-xs">
            Command not recognized: '<span className="text-white">{cmd}</span>'. Type '<span className="text-copper-400">help</span>' for available console commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      { id: Date.now(), command: inputVal, output: outputNode },
    ]);
    setInputVal('');
  };

  return (
    <section id="terminal" className="py-24 relative z-10 border-t border-steel-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left max-w-2xl mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-paper-900 border border-steel-700 font-mono text-xs text-copper-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>ENGINEERING CONSOLE</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
            Diagnostic <span className="text-copper-400">Console</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Execute system diagnostics to retrieve candidate metrics, stack parameters, and contact channels.
          </p>
        </div>

        <div className="tactile-card rounded-xl border border-steel-800 shadow-lg overflow-hidden">
          <div className="bg-paper-950 px-5 py-3 border-b border-steel-800 flex items-center justify-between font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-copper-500" />
              <span className="text-slate-300 font-bold">musharraf@engineering-console: ~</span>
            </div>

            <button
              onClick={() => setHistory([])}
              aria-label="Clear terminal history"
              className="p-1 rounded text-slate-400 hover:text-white text-xs font-mono flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 active:scale-95 disabled:opacity-50"
              title="Clear screen"
            >
              <Trash2 className="w-3.5 h-3.5 text-steel-400" />
              <span>Clear</span>
            </button>
          </div>

          <div
            ref={scrollContainerRef}
            className="p-6 bg-paper-950 font-mono text-xs space-y-4 max-h-96 overflow-y-auto min-h-[280px]"
          >
            {history.map((item) => (
              <div key={item.id} className="space-y-1">
                <div className="flex items-center gap-2 text-copper-400">
                  <span className="text-sage-400 font-bold">console:~$</span>
                  <span className="text-white font-semibold">{item.command}</span>
                </div>
                <div className="pl-4">{item.output}</div>
              </div>
            ))}

            <form onSubmit={handleCommand} className="flex items-center gap-2 pt-2">
              <label htmlFor="terminal-command-input" className="text-sage-400 font-bold shrink-0">console:~$</label>
              <input
                id="terminal-command-input"
                aria-label="Terminal command input"
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Type 'help', 'whoami', 'skills', 'projects', 'override'..."
                className="flex-1 bg-transparent border-none outline-none text-copper-300 font-mono text-xs focus-visible:ring-2 focus-visible:ring-copper-400 rounded px-1 placeholder:text-slate-400"
              />
              <button
                type="submit"
                aria-label="Run command"
                className="text-slate-400 hover:text-copper-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded p-1 active:scale-95 disabled:opacity-50"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
