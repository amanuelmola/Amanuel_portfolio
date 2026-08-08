import { Sparkles, GraduationCap, Cpu, Target, Zap, Users, Award, CheckCircle2 } from 'lucide-react';
import { whyWorkWithMe } from '../data/portfolioData.js';

export default function WhyWorkWithMe() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-emerald-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-teal-400" />;
      case 'Target': return <Target className="w-5 h-5 text-cyan-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Users': return <Users className="w-5 h-5 text-purple-400" />;
      default: return <Award className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section className="py-20 relative bg-slate-900/40 border-y border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Value Proposition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Work With Me
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            What I bring as an ambitious, disciplined early-career IT professional and aspiring developer.
          </p>
        </div>

        {/* 6 Value Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyWorkWithMe.map((item, idx) => (
            <div 
              key={idx}
              className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-6 space-y-3.5 transition-all duration-200 hover:scale-[1.01]"
            >
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 w-fit">
                {getIcon(item.icon)}
              </div>

              <h3 className="text-lg font-bold text-white">
                {item.title}
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Career Commitment Summary Card */}
        <div className="mt-12 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">
            Personal Brand Commitment
          </span>
          <p className="text-slate-200 text-base sm:text-lg font-medium italic">
            "I am eager to contribute to real-world technology projects, support end-users, and continuously develop into a versatile full-stack software and database specialist."
          </p>
        </div>

      </div>
    </section>
  );
}
