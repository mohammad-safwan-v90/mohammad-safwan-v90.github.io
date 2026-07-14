import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Search, Network, Cpu, Code2, Globe2, Sparkles, Filter, ShieldCheck } from 'lucide-react';
import { skills, certifications } from '../data';
import { SkillItem, SkillCategory } from '../types';

export default function Skills() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'Networking' | 'Cybersecurity' | 'Programming' | 'Cloud' | 'Tools' | 'ongoing'>('all');
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  // Map sub-categories to tabs
  const filterSkills = (skill: SkillItem) => {
    const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          skill.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    if (activeTab === 'all') return true;
    if (activeTab === 'ongoing') return false; // Handled separately
    return skill.category === activeTab;
  };

  const filteredSkills = skills.filter(filterSkills);

  // Filter certifications with status === 'ongoing' for our ongoing tab
  const filteredOngoing = certifications
    .filter(c => c.status === 'ongoing')
    .filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (c.code && c.code.toLowerCase().includes(searchTerm.toLowerCase())) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const getCategoryIcon = (category: SkillCategory) => {
    switch (category) {
      case 'Networking':
        return <Network className="w-3.5 h-3.5 text-brand" />;
      case 'Cybersecurity':
        return <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />;
      case 'Programming':
        return <Code2 className="w-3.5 h-3.5 text-blue-400" />;
      case 'Cloud':
        return <Globe2 className="w-3.5 h-3.5 text-cyan-400" />;
      case 'Tools':
        return <Cpu className="w-3.5 h-3.5 text-purple-400" />;
      default:
        return <Cpu className="w-3.5 h-3.5 text-text-muted" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <section id="skills" className="py-24 bg-bg-secondary relative overflow-hidden" ref={sectionRef}>
      {/* Decorative Orbs */}
      <div className="glow-red w-[500px] h-[500px] top-1/4 right-0 opacity-15" />
      <div className="glow-subtle w-[400px] h-[400px] bottom-10 left-10 opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">CORE EXPERTISE //</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Technical Skills &amp; Specialties
            </h2>
            <div className="h-[2px] w-12 bg-brand mt-4" />
            <p className="text-[11px] text-text-muted mt-3 font-mono leading-relaxed max-w-xl">
              Learning Progress – Self-assessed based on lab hours, projects, coursework, and standard certifications in progress.
            </p>
          </div>

          {/* Live Search Inputs */}
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search specific skill..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-neutral-900 border border-border-subtle focus:border-brand/50 text-white rounded-full py-3 pl-11 pr-6 text-xs focus:outline-none focus:ring-1 focus:ring-brand/40 placeholder-text-muted transition-all"
            />
          </div>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8 border-b border-border-subtle pb-6">
          <span className="font-mono text-[10px] text-text-muted tracking-wider uppercase mr-2 flex items-center space-x-1.5">
            <Filter className="w-3.5 h-3.5 text-brand" />
            <span>Categories:</span>
          </span>
          {[
            { id: 'all', label: 'All Specialties' },
            { id: 'Networking', label: 'Networking' },
            { id: 'Cybersecurity', label: 'Cybersecurity' },
            { id: 'Programming', label: 'Programming' },
            { id: 'Cloud', label: 'Cloud' },
            { id: 'Tools', label: 'Tools' },
            { id: 'ongoing', label: 'Active Study/Certs' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`font-display text-[10px] font-semibold uppercase tracking-wider px-4 py-2.5 rounded-full cursor-pointer transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-brand text-white shadow-[0_4px_15px_rgba(255,77,90,0.3)]'
                  : 'bg-neutral-900 text-text-secondary border border-border-subtle hover:border-brand/20 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Proficiency Legend (NEW) */}
        {activeTab !== 'ongoing' && (
          <div className="mb-8 p-4 bg-neutral-900/40 border border-white/5 rounded-2xl flex flex-wrap gap-x-8 gap-y-3 justify-center sm:justify-start items-center text-xs text-text-secondary font-mono">
            <span className="font-bold text-[10px] uppercase text-text-muted tracking-widest mr-2">Proficiency Legend:</span>
            <div className="flex items-center space-x-2">
              <div className="flex space-x-0.5">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="w-3 h-1.5 rounded-sm bg-brand/30" />
                ))}
              </div>
              <span className="text-[10px]">Learner (10% - 40%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex space-x-0.5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="w-3 h-1.5 rounded-sm bg-brand/60" />
                ))}
              </div>
              <span className="text-[10px]">Intermediate (50% - 70%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex space-x-0.5">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="w-3 h-1.5 rounded-sm bg-brand shadow-[0_0_4px_rgba(255,77,90,0.5)]" />
                ))}
              </div>
              <span className="text-[10px]">Advanced (80% - 100%)</span>
            </div>
          </div>
        )}

        {/* Informational Disclaimer Note for Ongoing Certifications */}
        <AnimatePresence mode="wait">
          {activeTab === 'ongoing' && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="mb-8 p-5 bg-neutral-900/80 border border-brand/30 rounded-2xl text-xs sm:text-sm leading-relaxed text-text-secondary font-mono flex items-start gap-4 shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 h-full w-[4px] bg-brand" />
              <div className="p-2 bg-brand/10 text-brand rounded-xl">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="font-bold uppercase tracking-wider text-white block mb-1 text-xs">Active Learning Journey //</span>
                These certifications are currently in active progress with structured hours. Progress reflects current lectures and labs completed.
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Skill Cards Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {activeTab === 'ongoing' ? (
              filteredOngoing.map((cert) => (
                <motion.div
                  key={cert.name}
                  variants={cardVariants}
                  layout
                  className="glass-card p-6 rounded-2xl border border-border-subtle hover:border-brand/35 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden shadow-lg"
                  whileHover={{ y: -5 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="space-y-4 relative z-10 w-full">
                    <div className="flex items-center justify-between">
                      {cert.code && (
                        <span className="bg-neutral-950 px-3 py-1 rounded-lg text-[9px] font-mono text-brand border border-brand/20 uppercase tracking-wider font-bold">
                          {cert.code}
                        </span>
                      )}
                      
                      <span className="bg-orange-500/10 text-orange-400 text-[9px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border border-orange-500/20 flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" />
                        <span>In Progress</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-white text-base tracking-wide group-hover:text-brand transition-colors leading-snug">
                        {cert.name}
                      </h3>
                      <p className="text-text-secondary text-xs mt-2 leading-relaxed min-h-[36px] line-clamp-2" title={cert.description}>
                        {cert.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/5 space-y-2 text-[10px] font-mono">
                      <div className="flex items-center justify-between">
                        <span className="text-text-muted">Status:</span>
                        <span className="text-orange-400 font-bold uppercase tracking-wider text-[9px]">Currently Studying</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-muted">Started Date:</span>
                        <span className="text-white font-medium">{cert.startedDate || '9 July 2026'}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-muted">Current Stage:</span>
                        <span className="text-brand font-medium truncate max-w-[150px]" title={cert.currentStage}>
                          {cert.currentStage || 'Foundations'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-muted">Goal:</span>
                        <span className="text-white font-medium truncate max-w-[150px]" title={cert.goal}>
                          {cert.goal || 'Certification Completion'}
                        </span>
                      </div>
                      {cert.estimatedCompletion && (
                        <div className="flex items-center justify-between pt-1 border-t border-white/5">
                          <span className="text-text-muted">Est. Completion:</span>
                          <span className="text-emerald-400 font-medium">{cert.estimatedCompletion}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              filteredSkills.map((skill) => {
                const blockCount = 10;
                const filledBlocks = Math.round(skill.levelPercent / 10);
                
                return (
                  <motion.div
                    key={skill.name}
                    variants={cardVariants}
                    layout
                    className="glass-card p-5 rounded-2xl border border-border-subtle hover:border-brand/35 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden shadow-lg"
                    whileHover={{ y: -5 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    
                    <div className="space-y-4 relative z-10">
                      <div className="flex items-center justify-between">
                        <span className="bg-neutral-950 px-3 py-1 rounded-lg text-[9px] font-mono text-text-secondary tracking-widest uppercase flex items-center space-x-1.5 border border-white/5">
                          {getCategoryIcon(skill.category)}
                          <span>{skill.category}</span>
                        </span>

                        {skill.isOngoing && (
                          <span className="bg-brand/10 text-brand text-[8px] font-semibold tracking-widest uppercase px-2 py-0.5 rounded-full border border-brand/20 flex items-center space-x-1 animate-pulse">
                            <Sparkles className="w-2.5 h-2.5" />
                            <span>Ongoing Cert</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-display font-bold text-white text-base tracking-wide group-hover:text-brand transition-colors">
                          {skill.name}
                        </h3>
                      </div>
                    </div>

                    {/* Segmented Progress Indicators */}
                    <div className="mt-6 relative z-10 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-text-muted">Level Status</span>
                        <span className="text-white font-semibold group-hover:text-brand transition-colors">
                          {skill.levelPercent}%
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: blockCount }).map((_, i) => (
                          <div
                            key={i}
                            className={`h-2 flex-1 rounded-sm transition-all duration-300 ${
                              i < filledBlocks
                                ? 'bg-brand shadow-[0_0_6px_rgba(255,77,90,0.5)]'
                                : 'bg-neutral-900 border border-white/5'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}

            {/* Empty Search Fallback */}
            {((activeTab === 'ongoing' && filteredOngoing.length === 0) || (activeTab !== 'ongoing' && filteredSkills.length === 0)) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-16 text-center space-y-3"
              >
                <div className="text-text-muted text-4xl">🔍</div>
                <h3 className="font-display text-white text-lg font-bold">No Skills Found</h3>
                <p className="text-text-muted text-sm max-w-sm mx-auto">
                  We couldn't find any skills matching "{searchTerm}" under the selected tab. Try adjusting your search keywords.
                </p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
