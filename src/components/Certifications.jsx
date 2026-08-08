import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { certificationsData } from '../data/portfolioData.js';

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Qualifications & Training</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications & Technical Credentials
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Verified technical training certifications and academic qualification records.
          </p>
        </div>

        {/* Certifications List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <div 
              key={idx}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 w-fit">
                  <ShieldCheck className="w-6 h-6 text-emerald-400" />
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block tracking-wider">
                    {cert.type}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                    {cert.title}
                  </h3>
                  <p className="text-slate-400 text-xs font-mono mt-0.5">
                    {cert.field}
                  </p>
                </div>

                <p className="text-slate-300 text-xs leading-relaxed">
                  {cert.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Practical Credential</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
