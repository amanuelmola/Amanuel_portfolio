import { X, Download, Printer, FileText, CheckCircle2, MapPin, Mail, Github, Linkedin, ShieldCheck } from 'lucide-react';
import { personalInfo, educationData, trainingData, experienceData, skillsData } from '../data/portfolioData.js';

export default function ResumeModal({ onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col print:max-h-none print:border-none print:shadow-none print:rounded-none print:bg-white print:text-black">
        
        {/* Modal Controls Top Bar (Hidden on Print) */}
        <div className="p-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between gap-4 shrink-0 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-white text-sm sm:text-base">
              Amanuel Mola — Curriculum Vitae
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/20 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              aria-label="Close CV Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable CV Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 flex-1 print:p-0 print:space-y-6">
          
          {/* Header */}
          <div className="border-b border-slate-800 print:border-gray-300 pb-6 space-y-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white print:text-black">
              {personalInfo.name}
            </h1>
            <p className="text-emerald-400 print:text-gray-800 font-semibold text-sm sm:text-base">
              {personalInfo.title}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 print:text-gray-600 font-mono">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 print:text-gray-600" />
                {personalInfo.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-emerald-400 print:text-gray-600" />
                {personalInfo.email}
              </span>
              <span className="flex items-center gap-1">
                <Github className="w-3.5 h-3.5 text-emerald-400 print:text-gray-600" />
                github.com/amanuelmola
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase text-emerald-400 print:text-black font-bold tracking-wider">
              Professional Summary
            </h2>
            <p className="text-slate-300 print:text-gray-800 text-xs sm:text-sm leading-relaxed">
              {personalInfo.bio}
            </p>
          </div>

          {/* Practical Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase text-emerald-400 print:text-black font-bold tracking-wider">
              Practical Training & Internship Experience
            </h2>
            <div className="bg-slate-950/80 print:bg-gray-50 border border-slate-800 print:border-gray-200 p-4 rounded-xl space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-white print:text-black text-sm">
                    {experienceData[0].title}
                  </h3>
                  <span className="text-xs text-emerald-400 print:text-gray-700 font-medium">
                    {experienceData[0].role}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-400 print:text-gray-600">
                  {experienceData[0].location}
                </span>
              </div>
              <ul className="space-y-1.5 pt-1">
                {experienceData[0].responsibilities.map((r, idx) => (
                  <li key={idx} className="text-xs text-slate-300 print:text-gray-800 flex items-start gap-2">
                    <span className="text-emerald-400 print:text-black">•</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase text-emerald-400 print:text-black font-bold tracking-wider">
              Education & Qualifications
            </h2>
            <div className="space-y-3">
              {educationData.map((edu, idx) => (
                <div key={idx} className="bg-slate-950/80 print:bg-gray-50 border border-slate-800 print:border-gray-200 p-4 rounded-xl space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-white print:text-black text-sm">
                      {edu.institution}
                    </h3>
                    {edu.status && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 print:bg-gray-200 print:text-black shrink-0 font-semibold">
                        {edu.status}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-emerald-400 print:text-gray-800 font-semibold">
                    {edu.program ? `${edu.program} — ${edu.degree}` : edu.degree}
                  </p>
                  <p className="text-xs text-slate-400 print:text-gray-600">
                    {edu.location} • {edu.type}
                  </p>
                </div>
              ))}

              {trainingData.map((t, idx) => (
                <div key={idx} className="bg-slate-950/80 print:bg-gray-50 border border-slate-800 print:border-gray-200 p-4 rounded-xl space-y-1">
                  <h3 className="font-bold text-white print:text-black text-sm">
                    {t.title}
                  </h3>
                  <p className="text-xs text-emerald-400 print:text-gray-800 font-semibold">
                    {t.institution}
                  </p>
                  <p className="text-xs text-slate-400 print:text-gray-600">
                    {t.duration}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Overview */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase text-emerald-400 print:text-black font-bold tracking-wider">
              Technical Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillsData.map((s, idx) => (
                <div key={idx} className="bg-slate-950/80 print:bg-gray-50 border border-slate-800 print:border-gray-200 p-3 rounded-xl space-y-1">
                  <span className="font-bold text-white print:text-black block">{s.category}</span>
                  <p className="text-slate-400 print:text-gray-700">
                    {s.items.map(i => i.name).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Note */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 text-xs text-slate-400 flex items-center justify-between shrink-0 print:hidden font-mono">
          <span>Note: PDF print layout is ATS formatted.</span>
          <span className="text-emerald-400">Addis Ababa, Ethiopia</span>
        </div>

      </div>
    </div>
  );
}
