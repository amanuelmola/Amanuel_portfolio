import { useState } from 'react';
import { FolderGit2, ExternalLink, Sparkles, CheckCircle2, Clock, Code2, ArrowUpRight, Cpu } from 'lucide-react';
import { projectsData } from '../data/portfolioData.js';
import ProjectModal from './ProjectModal.jsx';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = filter === 'All'
    ? projectsData
    : filter === 'Completed'
    ? projectsData.filter(p => p.statusType === 'completed')
    : projectsData.filter(p => p.statusType === 'prototype');

  return (
    <section id="projects" className="py-20 relative bg-slate-900/40 border-y border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Portfolio Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Practical Project Showcase
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Real applications, practical training solutions, and system concepts built to apply full-stack web and IT support principles.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center items-center gap-2 mb-10">
          {['All', 'Completed', 'Concept / Prototype'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                filter === tab
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-6 flex flex-col justify-between space-y-5 transition-all duration-300 hover:scale-[1.01] hover:shadow-xl hover:shadow-black/50"
            >
              <div className="space-y-4">
                
                {/* Status Badge & Category */}
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${
                    project.statusType === 'completed'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  }`}>
                    {project.status}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">
                  {project.shortDescription}
                </p>

                {/* Technologies List */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.slice(0, 4).map((tech, tIdx) => (
                    <span 
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300 text-[11px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 text-[11px] font-mono">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Key Learning Highlight */}
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-1">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold flex items-center gap-1">
                    <Cpu className="w-3 h-3" /> Practical Takeaway
                  </span>
                  <p className="text-xs text-slate-400 italic line-clamp-2">
                    "{project.learned}"
                  </p>
                </div>

              </div>

              {/* Action Button */}
              <button
                onClick={() => setSelectedProject(project)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-emerald-500/10 text-slate-200 hover:text-emerald-400 border border-slate-800 hover:border-emerald-500/40 text-xs font-semibold transition-all flex items-center justify-center gap-2 group/btn"
              >
                <span>View Details & Interactive Demo</span>
                <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform text-emerald-400" />
              </button>

            </div>
          ))}
        </div>

      </div>

      {/* Interactive Project Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
}
