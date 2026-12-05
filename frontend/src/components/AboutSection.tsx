import React from 'react';
import { Compass, Code, Server, CheckCircle2 } from 'lucide-react';
import type { ProfileInfo } from '../types';

interface AboutSectionProps {
  profile: ProfileInfo;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <section id="about" className="section-dark py-24 relative z-10 border-t border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cobalt-500/10 border border-cobalt-500/30 font-mono text-xs text-cobalt-400 font-bold">
              <Compass className="w-3.5 h-3.5" />
              <span>02 // THE ENGINEER BEHIND THE CODE</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Real Software <br />
              <span className="text-cobalt-400">Architect</span> & Lead <br />
              Full Stack Engineer.
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans max-w-prose">
              I’m <strong className="text-white font-semibold">{profile.name}</strong> based in {profile.location}. With over <span className="text-cobalt-400 font-bold">{profile.yearsOfExperience}+ years of production experience</span>, I specialize in building mission-critical web applications and modernizing complex enterprise systems combining robust ASP.NET Core backend engineering with modern React TypeScript frontend architectures.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="tactile-card-dark p-6 sm:p-7 rounded-2xl space-y-6 bg-slate-900/90 border border-slate-800">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-cobalt-400 font-bold font-mono text-xs uppercase tracking-wider">
                    <Server className="w-4 h-4 text-cobalt-400" /> Backend Core
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Expert in C#, ASP.NET Core REST & GraphQL APIs, Entity Framework Core, JWT security, and query optimization across SQL Server & PostgreSQL.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-copper-400 font-bold font-mono text-xs uppercase tracking-wider">
                    <Code className="w-4 h-4 text-copper-400" /> Web Modernization
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Proven track record transforming monolithic legacy VB6 desktop software into maintainable, cloud-hosted web platforms.
                  </p>
                </div>

              </div>

              <div className="space-y-2 pt-2 border-t border-slate-800">
                <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Engineering Principles & Delivery Ownership
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 font-sans">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sage-400 shrink-0" />
                    <span>End-to-End Requirements to Deployment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sage-400 shrink-0" />
                    <span>Database Query & Schema Optimization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sage-400 shrink-0" />
                    <span>Mentoring Junior Engineers & Code Reviews</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sage-400 shrink-0" />
                    <span>Azure Cloud Application Deployment</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
