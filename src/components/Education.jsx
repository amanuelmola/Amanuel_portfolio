import { GraduationCap, MapPin, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { educationData, trainingData } from '../data/portfolioData.js';

export default function Education() {
  return (
    <section id="education" className="py-20 relative bg-slate-900/30 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background & Practical Training</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & Qualifications
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            University studies, polytechnic technical qualifications, and structured practical training programs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Formal Education Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <GraduationCap className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-bold text-white tracking-tight">
                Academic & Higher Education
              </h3>
            </div>

            {educationData.map((edu, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5 flex flex-col justify-between hover:border-slate-700 transition-colors relative overflow-hidden"
              >
                {/* Accent indicator bar for ongoing program */}
                {edu.isOngoing && (
                  <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-emerald-500 to-amber-400" />
                )}

                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">
                          {edu.type}
                        </span>
                        {edu.program && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                            {edu.program}
                          </span>
                        )}
                      </div>
                      <h4 className="text-xl font-bold text-white">
                        {edu.institution}
                      </h4>
                      <p className="text-emerald-400 font-semibold text-sm mt-0.5">
                        {edu.degree}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 shrink-0">
                      <GraduationCap className="w-6 h-6 text-emerald-400" />
                    </div>
                  </div>

                  {/* Status & Location row */}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {edu.location}
                    </span>
                    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full font-semibold border ${
                      edu.isOngoing 
                        ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' 
                        : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    }`}>
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>{edu.status}</span>
                    </span>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {edu.description}
                  </p>

                  {/* Key Areas / Progress */}
                  <div className="space-y-2 pt-1">
                    <h5 className="text-[11px] font-mono uppercase text-slate-400 tracking-wider font-semibold">
                      Key Focus Areas & Status:
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {edu.keyAreas.map((area, aIdx) => (
                        <div key={aIdx} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-950/80 p-2 rounded-lg border border-slate-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="truncate">{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Practical Technical Training Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <Clock className="w-5 h-5 text-teal-400" />
              <h3 className="text-lg font-bold text-white tracking-tight">
                Practical Technical Training
              </h3>
            </div>

            {trainingData.map((prog, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
                  <div>
                    <span className="text-xs font-mono text-teal-400 uppercase tracking-wider font-semibold">
                      {prog.type}
                    </span>
                    <h4 className="text-lg font-bold text-white mt-0.5">
                      {prog.title}
                    </h4>
                    <p className="text-slate-300 text-sm font-medium">
                      {prog.institution}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-400 shrink-0 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {prog.duration}
                  </span>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {prog.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {prog.highlights.map((item, hIdx) => (
                    <span 
                      key={hIdx}
                      className="px-2.5 py-1 rounded-md bg-slate-950/90 border border-slate-800 text-slate-300 text-xs font-medium"
                    >
                      • {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
