import { useState } from 'react';
import { Code2, Terminal, Database, Wrench, Layers, CheckCircle2, Sparkles } from 'lucide-react';
import { skillsData } from '../data/portfolioData.js';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...skillsData.map(s => s.category)];

  const filteredSkills = selectedCategory === 'All'
    ? skillsData
    : skillsData.filter(s => s.category === selectedCategory);

  const getCategoryIcon = (categoryName) => {
    switch (categoryName) {
      case 'Web Development': return <Code2 className="w-5 h-5 text-emerald-400" />;
      case 'Programming': return <Terminal className="w-5 h-5 text-teal-400" />;
      case 'Databases': return <Database className="w-5 h-5 text-cyan-400" />;
      case 'IT & Hardware': return <Wrench className="w-5 h-5 text-amber-400" />;
      case 'Tools & Software': return <Layers className="w-5 h-5 text-purple-400" />;
      default: return <Sparkles className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Categorized Technical Skills
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            A practical overview of my technical stack spanning software development, databases, and IT hardware systems.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 scale-105'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="space-y-8">
          {filteredSkills.map((sec, idx) => (
            <div 
              key={idx}
              className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-6 hover:border-slate-700/80 transition-colors"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  {getCategoryIcon(sec.category)}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {sec.category}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {sec.description}
                  </p>
                </div>
              </div>

              {/* Technology Badges Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {sec.items.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="group bg-slate-950/80 hover:bg-slate-950 border border-slate-800/80 hover:border-emerald-500/40 p-3.5 rounded-xl transition-all duration-200 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-100 text-sm truncate group-hover:text-emerald-300 transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 shrink-0">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-1">
                        {skill.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
