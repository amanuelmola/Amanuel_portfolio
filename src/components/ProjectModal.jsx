import { useState } from 'react';
import { X, ExternalLink, Github, Sparkles, CheckCircle2, Code2, Layers, Cpu, ShieldAlert, ShoppingBag, Stethoscope, GraduationCap, Ticket, ShieldCheck, Plus, Search, Filter } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  // MERKATO Demo State
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (product) => {
    setCartItems(prev => [...prev, product]);
  };

  // Ticketing Demo State
  const [tickets, setTickets] = useState([
    { id: 'TCK-101', issue: 'Printer Driver Installation', category: 'Hardware', priority: 'Low', status: 'Resolved' },
    { id: 'TCK-102', issue: 'Network Connectivity Issue in Lab B', category: 'Networking', priority: 'High', status: 'In Progress' },
    { id: 'TCK-103', issue: 'OS Reinstallation & Driver Setup', category: 'Software', priority: 'Medium', status: 'Open' }
  ]);
  const [newIssue, setNewIssue] = useState('');
  const [newPriority, setNewPriority] = useState('Medium');
  
  const handleAddTicket = (e) => {
    e.preventDefault();
    if (!newIssue.trim()) return;
    const newTck = {
      id: `TCK-10${tickets.length + 4}`,
      issue: newIssue,
      category: 'Support',
      priority: newPriority,
      status: 'Open'
    };
    setTickets([newTck, ...tickets]);
    setNewIssue('');
  };

  // Security Management Demo State
  const [visitors, setVisitors] = useState([
    { id: 1, name: 'Abebe Kebede', role: 'Student', item: 'Laptop HP 15', time: '08:30 AM', status: 'Checked In' },
    { id: 2, name: 'Tigist Hailu', role: 'Visitor', item: 'Camera Bag', time: '09:15 AM', status: 'Checked In' },
    { id: 3, name: 'Dawit Tadesse', role: 'Student', item: 'None', time: '07:45 AM', status: 'Checked Out' }
  ]);
  const [visitorName, setVisitorName] = useState('');
  const [visitorItem, setVisitorItem] = useState('');

  const handleAddVisitor = (e) => {
    e.preventDefault();
    if (!visitorName.trim()) return;
    const newV = {
      id: Date.now(),
      name: visitorName,
      role: 'Student/Visitor',
      item: visitorItem || 'None',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Checked In'
    };
    setVisitors([newV, ...visitors]);
    setVisitorName('');
    setVisitorItem('');
  };

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-start justify-between gap-4 bg-slate-950/60 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold ${
                project.statusType === 'completed'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
              }`}>
                {project.status}
              </span>
              <span className="text-xs text-slate-400 font-mono">• {project.category}</span>
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Close Project Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs inside Modal */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-slate-800/80 bg-slate-900 shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 px-3 text-sm font-semibold transition-colors border-b-2 ${
              activeTab === 'overview'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Overview & Architecture
          </button>
          <button
            onClick={() => setActiveTab('demo')}
            className={`pb-3 px-3 text-sm font-semibold transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === 'demo'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Interactive Demo Preview</span>
          </button>
        </div>

        {/* Modal Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {activeTab === 'overview' ? (
            <div className="space-y-6">
              
              {/* Full Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider font-semibold">
                  Project Description:
                </h4>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              {/* Technologies Used */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider font-semibold">
                  Technologies & Concepts:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400 text-xs font-mono font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features List */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider font-semibold">
                  Implemented Features:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Practical Learnings */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1.5">
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-bold flex items-center gap-1.5">
                  <Cpu className="w-4 h-4" /> What I Learned Building This Project:
                </span>
                <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                  "{project.learned}"
                </p>
              </div>

            </div>
          ) : (
            /* Interactive Demo Tab */
            <div className="space-y-6">
              
              {/* MERKATO Demo */}
              {project.id === 'merkato' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                      <ShoppingBag className="w-4 h-4" /> MERKATO Marketplace Preview
                    </span>
                    <span className="text-xs font-mono text-slate-300 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                      Cart: <strong className="text-emerald-400">{cartItems.length} items</strong>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {project.demoPreview.sampleProducts.map((prod, pIdx) => (
                      <div key={pIdx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 uppercase">{prod.category}</span>
                          <h5 className="font-bold text-white text-sm">{prod.name}</h5>
                          <p className="text-emerald-400 font-mono font-bold text-xs mt-1">{prod.price}</p>
                        </div>
                        <button
                          onClick={() => addToCart(prod)}
                          className="w-full py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add to Cart
                        </button>
                      </div>
                    ))}
                  </div>

                  {cartItems.length > 0 && (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-300 flex items-center justify-between">
                      <span>Item added to Merkato state! Simulator working smoothly.</span>
                      <button onClick={() => setCartItems([])} className="underline text-xs font-mono">Clear</button>
                    </div>
                  )}
                </div>
              )}

              {/* Hospital Demo */}
              {project.id === 'hospital' && (
                <div className="space-y-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold">
                      <Stethoscope className="w-4 h-4" /> Hospital Department Portal
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {project.demoPreview.departments.map((dept, dIdx) => (
                        <div key={dIdx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs font-medium flex items-center justify-between">
                          <span>{dept}</span>
                          <span className="text-[10px] text-emerald-400 font-mono">Active</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* School Demo */}
              {project.id === 'school' && (
                <div className="space-y-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold">
                      <GraduationCap className="w-4 h-4" /> School Noticeboard Stream
                    </div>
                    <div className="space-y-2">
                      {project.demoPreview.announcements.map((ann, aIdx) => (
                        <div key={aIdx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{ann}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Ticketing System Demo */}
              {project.id === 'ticketing' && (
                <div className="space-y-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                        <Ticket className="w-4 h-4" /> Interactive Support Ticket Manager
                      </span>
                      <span className="text-xs text-slate-400 font-mono">Simulated Workflow</span>
                    </div>

                    <form onSubmit={handleAddTicket} className="flex gap-2">
                      <input
                        type="text"
                        value={newIssue}
                        onChange={(e) => setNewIssue(e.target.value)}
                        placeholder="Log new IT issue (e.g. WiFi config)..."
                        className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                      />
                      <select
                        value={newPriority}
                        onChange={(e) => setNewPriority(e.target.value)}
                        className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-300 focus:outline-none"
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors"
                      >
                        Submit Ticket
                      </button>
                    </form>

                    <div className="space-y-2">
                      {tickets.map((t) => (
                        <div key={t.id} className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                          <div>
                            <span className="font-mono text-emerald-400 font-bold mr-2">{t.id}</span>
                            <span className="text-white font-medium">{t.issue}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded font-mono text-[10px] ${
                              t.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-300'
                            }`}>
                              {t.priority}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]">
                              {t.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Security Management Demo */}
              {project.id === 'security' && (
                <div className="space-y-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-amber-400 font-bold flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" /> Entry Check-in Prototype Log
                      </span>
                      <span className="text-[11px] text-amber-400 font-mono bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                        Concept Demo
                      </span>
                    </div>

                    <form onSubmit={handleAddVisitor} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="Visitor / Student Name..."
                        className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                      />
                      <input
                        type="text"
                        value={visitorItem}
                        onChange={(e) => setVisitorItem(e.target.value)}
                        placeholder="Restricted Item (e.g. Laptop)..."
                        className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                      />
                      <button
                        type="submit"
                        className="py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-colors"
                      >
                        Record Entry
                      </button>
                    </form>

                    <div className="space-y-2">
                      {visitors.map((v) => (
                        <div key={v.id} className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                          <div>
                            <span className="text-white font-bold block">{v.name}</span>
                            <span className="text-slate-400 font-mono text-[10px]">Item: {v.item}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-slate-400 font-mono text-[10px] block">{v.time}</span>
                            <span className="text-emerald-400 font-mono font-bold text-[10px]">{v.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between gap-4 shrink-0 text-xs text-slate-400">
          <span className="font-mono">GitHub Repository available upon request</span>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-medium transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Amanuel's GitHub</span>
          </a>
        </div>

      </div>
    </div>
  );
}
