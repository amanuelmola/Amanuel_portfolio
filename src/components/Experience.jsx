import { Briefcase, Calendar, MapPin, CheckCircle2, ShieldCheck, Code2, Wrench, Database } from 'lucide-react';
import { experienceData } from '../data/portfolioData.js';

export default function Experience() {
  const exp = experienceData[0];

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Practical Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Practical Training & Internship Experience
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Hands-on technical experience acquired through structured technical education, practical training programs, and internship roles.
          </p>
        </div>

        {/* Practical Experience Timeline Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-8 max-w-4xl mx-auto relative overflow-hidden">
          
          {/* Subtle Accent Edge */}
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-emerald-500 via-teal-500 to-cyan-500"></div>

          {/* Role Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6 pl-2">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>{exp.type}</span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                {exp.title}
              </h3>
              <p className="text-slate-300 font-medium text-base mt-1">
                {exp.role}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono bg-slate-950 p-2.5 rounded-xl border border-slate-800 self-start sm:self-auto">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{exp.location}</span>
            </div>
          </div>

          {/* Overview Statement */}
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed pl-2">
            {exp.summary}
          </p>

          {/* Responsibilities Breakdown */}
          <div className="space-y-4 pl-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
              Core Technical Experience Highlights:
            </h4>

            <div className="space-y-3">
              {exp.responsibilities.map((resp, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm leading-normal">
                    {resp}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Category Tags */}
          <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2 pl-2">
            <span className="text-xs font-mono text-slate-400 mr-2">Focus Areas:</span>
            <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-emerald-400" /> Web Development
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-teal-400" /> Database Management
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-cyan-400" /> IT Support & Hardware
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
