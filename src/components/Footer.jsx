import { ArrowUp, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData.js';

export default function Footer({ onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 text-slate-400 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800/80">
          
          {/* Brand & Bio */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold text-base shadow-md">
                AM
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                {personalInfo.name}
              </span>
            </div>

            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              {personalInfo.shortBio}
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-bold block">
              Quick Navigation
            </span>
            <ul className="space-y-2 text-xs font-medium">
              <li><a href="#home" className="hover:text-emerald-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">About Me</a></li>
              <li><a href="#skills" className="hover:text-emerald-400 transition-colors">Technical Skills</a></li>
              <li><a href="#education" className="hover:text-emerald-400 transition-colors">Education & Training</a></li>
              <li><a href="#projects" className="hover:text-emerald-400 transition-colors">Featured Projects</a></li>
              <li>
                <button onClick={onOpenResume} className="hover:text-emerald-400 transition-colors text-left">
                  Download CV / Resume
                </button>
              </li>
            </ul>
          </div>

          {/* Social Profiles */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-bold block">
              Connect With Me
            </span>
            
            <div className="space-y-2.5 text-xs font-medium">
              <a 
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4 text-emerald-400" />
                <span>github.com/amanuelmola</span>
              </a>

              <a 
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 text-emerald-400" />
                <span>LinkedIn Profile</span>
              </a>

              <a 
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
                aria-label="Email Contact"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>{personalInfo.email}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-800 transition-all flex items-center gap-2"
            aria-label="Back to Top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
