import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, FileText, Briefcase, GraduationCap, Mail, Phone, MapPin } from 'lucide-react';
import type { ProfileInfo, ExperienceItem, EducationItem } from '../types';
import { LinkedinIcon } from './LinkedinIcon';
import { GithubIcon } from './GithubIcon';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileInfo;
  experiences: ExperienceItem[];
  education: EducationItem[];
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  profile,
  experiences,
  education,
}) => {
  const handleDownload = () => {
    const textContent = `
MOHAMED MUSHARRAF BOOKBINDER
Surat, Gujarat, India | ${profile.phone} | ${profile.email}
LinkedIn: ${profile.linkedInUrl}
GitHub: ${profile.gitHubUrl}
${profile.title} | ${profile.subtitle}

CORE TECHNOLOGIES
${profile.highlightTags.join(' • ')}

PROFESSIONAL SUMMARY
${profile.summary}

PROFESSIONAL EXPERIENCE
${experiences
  .map(
    (e) => `
${e.role} — ${e.company}
${e.period} | ${e.location}
Key Accomplishments:
${e.responsibilities.map((r) => `- ${r}`).join('\n')}
Technologies: ${e.technologies.join(', ')}
`
  )
  .join('\n')}

EDUCATION
${education.map((ed) => `- ${ed.degree} — ${ed.institution} (${ed.grade})`).join('\n')}
    `.trim();

    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Mohamed_Musharraf_Bookbinder_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-paper-950/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          className="relative w-full max-w-3xl tactile-card p-6 sm:p-8 rounded-2xl border border-steel-700 shadow-lg z-10 my-8 space-y-6 text-left max-h-[85vh] overflow-y-auto"
        >
          <div className="flex items-start justify-between border-b border-steel-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-paper-950 border border-copper-500/40 flex items-center justify-center">
                <FileText className="w-4 h-4 text-copper-400" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Curriculum Vitae</h3>
                <p className="text-xs font-mono text-slate-400">Mohamed Musharraf Bookbinder</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => window.print()}
                data-cursor="PRINT"
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded bg-paper-950 hover:bg-paper-900 text-slate-200 font-mono font-bold text-xs border border-steel-700 transition-all motion-reduce:transition-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50"
              >
                <Printer className="w-3.5 h-3.5 text-copper-400" />
                <span>Print PDF</span>
              </button>

              <button
                onClick={handleDownload}
                data-cursor="DOWNLOAD"
                className="flex items-center gap-2 px-4 py-2 rounded bg-copper-500 hover:bg-copper-600 text-white font-mono font-bold text-xs border border-copper-400/50 shadow-md transition-all motion-reduce:transition-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CV</span>
              </button>

              <button
                onClick={onClose}
                aria-label="Close resume modal"
                className="p-1.5 rounded bg-paper-950 text-slate-400 hover:text-white border border-steel-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div id="printable-resume" className="bg-paper-950 p-6 rounded-xl border border-steel-800 space-y-5 font-sans">
            <div className="border-b border-steel-800 pb-4 space-y-1.5">
              <h2 className="font-display text-2xl font-extrabold text-white">{profile.name}</h2>
              <p className="text-xs font-mono text-copper-400 font-bold">{profile.subtitle}</p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono pt-1">
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-copper-400" />{profile.location}</span>
                <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-copper-400" />{profile.email}</span>
                <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-copper-400" />{profile.phone}</span>
                <a href={profile.linkedInUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-400 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded active:opacity-80">
                  <LinkedinIcon className="w-3.5 h-3.5 text-blue-400" /> LinkedIn
                </a>
                {profile.gitHubUrl && (
                  <a href={profile.gitHubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-slate-300 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded active:opacity-80">
                    <GithubIcon className="w-3.5 h-3.5 text-copper-400" /> GitHub
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">Core Stack</h4>
              <div className="flex flex-wrap gap-1.5">
                {profile.highlightTags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded bg-paper-900 border border-steel-800 text-slate-300 font-mono text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">Professional Summary</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">{profile.summary}</p>
            </div>

            <div className="space-y-3.5">
              <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-copper-400" /> Professional Experience
              </h4>
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-1 pl-3 border-l-2 border-steel-800">
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="font-bold text-white">{exp.role} — <span className="text-copper-400">{exp.company}</span></span>
                    <span className="font-mono text-slate-400 text-xs">{exp.period}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-300 pt-0.5">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-copper-400">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-2 border-t border-steel-800">
              <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-sage-400" /> Education
              </h4>
              {education.map((ed) => (
                <div key={ed.id} className="flex justify-between items-center text-xs font-sans">
                  <div>
                    <span className="font-bold text-white">{ed.degree}</span>
                    <p className="text-slate-400">{ed.institution}</p>
                  </div>
                  <span className="font-mono text-sage-400 font-bold">{ed.grade}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      )}
    </AnimatePresence>
  );
};
