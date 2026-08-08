import { User, MapPin, Target, Sparkles, CheckCircle2, ShieldCheck, Award } from 'lucide-react';
import { personalInfo } from '../data/portfolioData.js';

export default function About() {
  const coreCompetencies = [
    "Web Development (HTML, CSS, JavaScript, React)",
    "Database Administration & SQL Design",
    "Enterprise Application Development Concepts",
    "IT Support & Helpdesk Workflows",
    "Computer Hardware Maintenance & Diagnostics",
    "Networking Fundamentals & LAN Configuration",
  ];

  return (
    <section id="about" className="py-20 relative bg-slate-900/40 border-y border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Motivated Early-Career IT Professional
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl font-normal">
            Building practical, hands-on experience across web development, database systems, enterprise applications, and IT support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Story & Tone */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              <p className="text-slate-100 font-medium text-lg border-l-2 border-emerald-500 pl-3">
                I am an IT student based in <span className="text-emerald-400 font-semibold">{personalInfo.location}</span>, actively pursuing opportunities to apply and expand my technical capabilities in real-world environments.
              </p>
              
              <p>
                My educational background includes university studies at <strong className="text-white">Addis Ababa University</strong> (Extension Program — Logistics & Supply Chain Management, completed Year 2 & continuing to Year 3) and <strong className="text-white">Database Administration & Website Development (Level 4)</strong> at Addis Ababa Tegbare-id Polytechnic College, alongside practical technical training at Kiyas Training Center.
              </p>

              <p>
                Rather than claiming years of senior industry experience, I pride myself on an <strong className="text-emerald-400">honest, disciplined, and proactive approach</strong>. I continuously work on practical projects — building e-commerce interfaces, helpdesk ticketing systems, and school/hospital portals — to translate academic theory into dependable software and IT support.
              </p>
            </div>

            {/* Quick Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800/80">
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 block font-mono">Location</span>
                <span className="text-sm font-semibold text-slate-200 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Addis Ababa
                </span>
              </div>

              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 block font-mono">Qualification</span>
                <span className="text-sm font-semibold text-slate-200 flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-400 shrink-0" /> Level 4 IT
                </span>
              </div>

              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 col-span-2 sm:col-span-1">
                <span className="text-xs text-slate-400 block font-mono">Goal</span>
                <span className="text-sm font-semibold text-emerald-400 flex items-center gap-1 mt-0.5">
                  <Target className="w-3.5 h-3.5 shrink-0" /> Continuous Growth
                </span>
              </div>
            </div>
          </div>

          {/* Core Areas Covered */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <span>Primary Technical Focus Areas</span>
              </h3>
              
              <ul className="space-y-3">
                {coreCompetencies.map((area, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mindset Statement Card */}
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm text-slate-300 space-y-1.5">
              <span className="font-bold text-emerald-400 flex items-center gap-1">
                <Award className="w-4 h-4" /> Career Philosophy
              </span>
              <p className="text-slate-300 italic">
                "I bring a high willingness to learn, adaptability, and dedication to every team or project I join."
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
