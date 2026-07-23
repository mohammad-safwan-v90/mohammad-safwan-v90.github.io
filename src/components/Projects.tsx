import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Github, Play, ExternalLink, X, CheckSquare, ShieldCheck, Cpu, Clock, AlertTriangle, Hammer, Compass, Code2 } from 'lucide-react';
import { projects } from '../data';
import { ProjectItem } from '../types';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeScreenTab, setActiveScreenTab] = useState<number>(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 80, damping: 15 } }
  };

  // Static placeholder visual styling for cards
  const getProjectVisual = (id: string) => {
    if (id === 'proj-1') {
      return (
        <div className="w-full h-full bg-[#0b0b0b] font-mono p-4 flex flex-col justify-between border-b border-border-subtle overflow-hidden relative">
          <div className="text-[10px] text-emerald-400/70 space-y-1">
            <div>[SYS_SYSINIT] Loading database.dat... OK</div>
            <div>[BANK_CORE] Class Account initialized</div>
            <div>[SEC_MODULE] AES-256 state loaded</div>
          </div>
          <div className="my-auto text-center space-y-1.5 z-10">
            <div className="text-xs uppercase tracking-widest text-brand font-bold">Transaction Terminal</div>
            <div className="text-2xl font-extrabold text-white tracking-wider font-display">BANK_CORE_VM</div>
            <div className="text-[10px] text-text-muted">Built with Java Standard Stream IO</div>
          </div>
          <div className="text-right text-[10px] text-white/30 font-bold tracking-widest">
            OOP_ENCAPSULATION.class
          </div>
          <div className="absolute inset-0 bg-radial-gradient(circle, rgba(255, 77, 90, 0.08) 0%, rgba(0,0,0,0) 70%)" />
        </div>
      );
    } else {
      return (
        <div className="w-full h-full bg-[#030303] p-4 flex flex-col justify-between border-b border-border-subtle overflow-hidden relative">
          <div className="text-[10px] text-red-500/50 font-mono flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
            <span>GODOT ENGINE ENVIRONMENT</span>
          </div>
          <div className="my-auto text-center space-y-1 z-10">
            <div className="text-xs uppercase tracking-widest text-[#B5B5B5] font-bold">Psychological Narrative</div>
            <div className="text-2xl font-black text-brand italic tracking-tight font-display">INK NEVER RESTS</div>
            <div className="text-[10px] text-text-muted font-mono">GDScript // Spatial shaders // 3D triggers</div>
          </div>
          <div className="text-right text-[10px] text-text-muted font-mono">
            V_1.0.1_STABLE
          </div>
          <div className="absolute inset-0 bg-radial-gradient(circle, rgba(255, 255, 255, 0.03) 0%, rgba(0,0,0,0) 80%)" />
        </div>
      );
    }
  };

  // Mock Screenshots Carousel Data (interactive HTML/CSS previews of the system outputs)
  const getMockScreenshots = (id: string, tabIndex: number) => {
    if (id === 'proj-1') {
      const bankScreens = [
        {
          title: 'Main Terminal Console',
          content: (
            <div className="bg-black/90 p-4 rounded-xl border border-white/5 font-mono text-[10px] sm:text-xs text-text-secondary h-48 overflow-y-auto space-y-1.5 scrollbar-thin">
              <div className="text-text-muted">--- Mohammad Safwan Secure Banking System v1.0.0 ---</div>
              <div className="text-white font-semibold">1. [ADMIN PORTAL] Access System Records</div>
              <div className="text-white font-semibold">2. [CLIENT HUB] Access Savings Account</div>
              <div className="text-white font-semibold">3. [AUDIT ENGINE] View Security Log Entries</div>
              <div className="text-white font-semibold">4. [CORE EXIT] Terminate Safe Stream</div>
              <div className="text-emerald-400">&gt; select option: 1</div>
              <div className="text-yellow-500">[ALERT] Multi-factor password credential lookup requested...</div>
              <div className="text-emerald-400">&gt; pass_key: **********</div>
              <div className="text-emerald-400">[SUCCESS] Privileged access authorized. Loading database_records...</div>
            </div>
          )
        },
        {
          title: 'Security Audit Logs',
          content: (
            <div className="bg-black/90 p-4 rounded-xl border border-white/5 font-mono text-[10px] sm:text-xs text-text-secondary h-48 overflow-y-auto space-y-1.5 scrollbar-thin">
              <div className="text-red-400 font-semibold">[SEC_VIOLATION] 14:02:51 UTC - Unauthenticated read block attempt!</div>
              <div className="text-text-muted">Target Module: /models/Account.class</div>
              <div className="text-emerald-400">[AUDIT] 14:03:02 UTC - Admin Account verified successfully</div>
              <div className="text-text-muted">User ID: SAFWAN_ADMIN // Access Token: C_89A_F02</div>
              <div className="text-emerald-400">[AUDIT] 14:04:12 UTC - Client savings stream balance query (UID: 1022)</div>
              <div className="text-text-muted">Balance check state: OK // Transaction Hash matching: SUCCESS</div>
            </div>
          )
        }
      ];
      return bankScreens[tabIndex] || bankScreens[0];
    } else {
      const godotScreens = [
        {
          title: 'Spatial Audio Trigger',
          content: (
            <div className="bg-black/90 p-4 rounded-xl border border-white/5 font-mono text-[10px] sm:text-xs text-text-secondary h-48 overflow-y-auto space-y-1 scrollbar-thin">
              <div className="text-blue-400"># GDScript Event Handler: SpatialAudioTrigger.gd</div>
              <div className="text-purple-400">extends <span className="text-white">Area3D</span></div>
              <div className="text-purple-400">@on_ready var <span className="text-white">stream_player = $AudioStreamPlayer3D</span></div>
              <div className="text-text-muted"></div>
              <div className="text-purple-400">func <span className="text-white">_on_body_entered(body):</span></div>
              <div className="text-white pl-4">if body.is_in_group("Player"):</div>
              <div className="text-white pl-8">stream_player.play()</div>
              <div className="text-yellow-500 pl-8"># Fire procedural lighting flash shadow state</div>
              <div className="text-white pl-8">get_node("../FlashLight").pulse_shadows(1.5)</div>
              <div className="text-emerald-400 pl-8">queue_free() # Clean memory node</div>
            </div>
          )
        },
        {
          title: 'Spatial Shader Code',
          content: (
            <div className="bg-black/90 p-4 rounded-xl border border-white/5 font-mono text-[10px] sm:text-xs text-text-secondary h-48 overflow-y-auto space-y-1 scrollbar-thin">
              <div className="text-cyan-400">// Dynamic Fog / Shadow Occlusion Shader</div>
              <div className="text-purple-400">shader_type <span className="text-white">spatial;</span></div>
              <div className="text-purple-400">render_mode <span className="text-white">blend_mix, depth_draw_opaque;</span></div>
              <div className="text-text-muted"></div>
              <div className="text-purple-400">uniform vec4 <span className="text-white">fog_color : source_color = vec4(0.05, 0.05, 0.05, 1.0);</span></div>
              <div className="text-purple-400">uniform float <span className="text-white">density : hint_range(0.0, 1.0) = 0.35;</span></div>
              <div className="text-text-muted"></div>
              <div className="text-purple-400">void <span className="text-white">fragment() {"{"}</span></div>
              <div className="text-white pl-4">vec3 raw_view = normalize(VIEW);</div>
              <div className="text-white pl-4">ALBEDO = mix(ALBEDO, fog_color.rgb, density * abs(raw_view.z));</div>
              <div className="text-white pl-4">EMISSION = vec3(0.02, 0.0, 0.0); // subtle red hue</div>
              <div className="text-purple-400">{"}"}</div>
            </div>
          )
        }
      ];
      return godotScreens[tabIndex] || godotScreens[0];
    }
  };

  const handleOpenProject = (proj: ProjectItem) => {
    setSelectedProject(proj);
    setActiveScreenTab(0);
  };

  return (
    <section id="projects" className="py-24 bg-bg-primary relative overflow-hidden" ref={ref}>
      {/* Decorative Gradients */}
      <div className="glow-red w-[500px] h-[500px] -top-10 -right-10 opacity-15" />
      <div className="glow-subtle w-[400px] h-[400px] bottom-10 left-10 opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
          <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold font-mono">PRACTICAL REPERTOIRE //</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Hands-on Portfolio Labs
          </h2>
          <p className="text-text-secondary text-xs sm:text-sm mt-2">
            Showcasing secure coding practices, OOP encapsulation, spatial scripting logic, and procedural automation architectures.
          </p>
          <div className="h-[2px] w-12 bg-brand mx-auto mt-4" />
        </div>

        {/* Projects Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {projects.map((proj) => (
            <motion.div
              key={proj.id}
              variants={cardVariants}
              className="glass-card rounded-3xl overflow-hidden shadow-xl border border-border-subtle group flex flex-col justify-between transition-all duration-500 h-full hover:shadow-[0_15px_35px_-10px_rgba(255,77,90,0.15)] hover:border-brand/35"
            >
              {/* Card visual showcase */}
              <div className="aspect-video w-full relative overflow-hidden img-hover-zoom bg-neutral-900 border-b border-white/5">
                {getProjectVisual(proj.id)}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/40 to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Card Details Panel */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="bg-neutral-900 border border-border-subtle px-3 py-1 rounded-lg text-[9px] font-mono text-brand font-bold uppercase tracking-wider">
                      {proj.technology}
                    </span>
                    <span className="bg-neutral-950/80 text-[8px] font-mono text-emerald-400 px-2.5 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest font-bold">
                      {proj.status || 'Completed'}
                    </span>
                  </div>

                  <h3 className="font-display text-xl md:text-2xl font-bold text-white tracking-tight group-hover:text-brand transition-colors">
                    {proj.title}
                  </h3>

                  <p className="text-text-secondary text-xs sm:text-sm leading-relaxed font-sans">
                    {proj.description}
                  </p>
                </div>

                {/* Actions bottom row */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <button
                    onClick={() => handleOpenProject(proj)}
                    className="font-display text-[10px] font-semibold uppercase tracking-widest text-text-secondary hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
                  >
                    <span>Analyze Blueprint</span>
                    <ExternalLink className="w-3.5 h-3.5 text-brand" />
                  </button>

                  <div className="flex items-center space-x-2.5">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-neutral-900 hover:bg-brand/10 hover:text-brand border border-border-subtle hover:border-brand/30 text-text-secondary rounded-xl transition-all duration-300 cursor-pointer"
                        title="View Code on GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {proj.playUrl && (
                      <a
                        href={proj.playUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-brand/10 border border-brand/20 text-brand rounded-xl hover:bg-brand hover:text-white hover:shadow-[0_4px_15px_rgba(255,77,90,0.3)] transition-all duration-300 cursor-pointer flex items-center space-x-1 text-xs font-semibold"
                        title="Play game on itch.io"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span className="text-[9px] uppercase font-bold tracking-wider px-0.5">Play</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Detailed Modal Overlay popup */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
            >
              {/* Dark backdrop blur */}
              <div
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-pointer"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 25 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 25 }}
                transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                className="bg-[#111111] border border-border-subtle max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 md:p-8 shadow-2xl relative z-10 scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute right-4 top-4 md:right-6 md:top-6 p-2 rounded-full hover:bg-neutral-900 border border-border-subtle text-text-secondary hover:text-white cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Modal Header */}
                <div className="space-y-4 pr-10">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-neutral-900 border border-brand/20 px-3 py-1 rounded-lg text-[9px] font-mono text-brand font-bold uppercase tracking-wider">
                      {selectedProject.technology}
                    </span>
                    <span className="bg-neutral-900 border border-white/5 px-2.5 py-1 rounded-lg text-[9px] font-mono text-text-muted uppercase tracking-wider">
                      Diff: {selectedProject.difficulty || 'Medium'}
                    </span>
                    <span className="bg-neutral-900 border border-white/5 px-2.5 py-1 rounded-lg text-[9px] font-mono text-text-muted uppercase tracking-wider">
                      Time: {selectedProject.duration || '4 Weeks'}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                    {selectedProject.title}
                  </h3>
                </div>

                {/* Main Modal Body */}
                <div className="mt-6 space-y-6 border-t border-white/5 pt-6 font-sans">
                  
                  {/* Metadata Row */}
                  <div className="grid grid-cols-2 gap-4 bg-neutral-900/50 p-4 rounded-2xl border border-white/5">
                    <div className="flex items-center space-x-2.5">
                      <Cpu className="w-4 h-4 text-brand" />
                      <div>
                        <p className="font-mono text-[9px] text-text-muted uppercase">My Role</p>
                        <p className="text-xs font-semibold text-white">{selectedProject.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <Clock className="w-4 h-4 text-brand" />
                      <div>
                        <p className="font-mono text-[9px] text-text-muted uppercase">Project Status</p>
                        <p className="text-xs font-semibold text-white">{selectedProject.status || 'Completed'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Project Overview */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center space-x-1.5">
                      <Compass className="w-4 h-4 text-brand" />
                      <span>Project Overview //</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Problem Solved */}
                  {selectedProject.problemSolved && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center space-x-1.5">
                        <AlertTriangle className="w-4 h-4 text-brand" />
                        <span>Problem Solved //</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans bg-brand/5 p-3.5 rounded-xl border border-brand/20">
                        {selectedProject.problemSolved}
                      </p>
                    </div>
                  )}

                  {/* Screenshots / Mock Code Outputs Switcher */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center space-x-1.5">
                        <Code2 className="w-4 h-4 text-brand" />
                        <span>Console Screen Visuals //</span>
                      </h4>
                      <div className="flex space-x-1.5">
                        {['Menu Display', 'Log Stream'].map((label, i) => (
                          <button
                            key={i}
                            onClick={() => setActiveScreenTab(i)}
                            className={`px-3 py-1 text-[9px] font-mono rounded font-bold uppercase transition-all border ${
                              activeScreenTab === i
                                ? 'bg-brand text-white border-brand'
                                : 'bg-neutral-900 text-text-secondary border-white/5 hover:text-white'
                            }`}
                          >
                            {selectedProject.id === 'proj-1' 
                              ? (i === 0 ? 'Terminal UI' : 'Audit Logs')
                              : (i === 0 ? 'Event Trigger' : 'Shader Code')}
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* Render active mock screen */}
                    <div className="relative group">
                      {getMockScreenshots(selectedProject.id, activeScreenTab).content}
                      <span className="absolute bottom-2 right-2 text-[8px] font-mono text-white/20 bg-black/60 px-2 py-0.5 rounded border border-white/5 font-bold uppercase">
                        {getMockScreenshots(selectedProject.id, activeScreenTab).title}
                      </span>
                    </div>
                  </div>

                  {/* Key Features Bullet list */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center space-x-1.5">
                      <CheckSquare className="w-4 h-4 text-brand" />
                      <span>Key Features &amp; Implementation //</span>
                    </h4>
                    <ul className="space-y-2 pl-1">
                      {selectedProject.features.map((feature, idx) => (
                        <li key={idx} className="text-xs text-text-secondary flex items-start space-x-2.5 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0 mt-1.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Architecture */}
                  {selectedProject.architecture && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center space-x-1.5">
                        <Cpu className="w-4 h-4 text-brand" />
                        <span>System Architecture //</span>
                      </h4>
                      <p className="text-xs text-text-secondary leading-relaxed font-sans bg-neutral-900/60 p-3.5 rounded-xl border border-white/5">
                        {selectedProject.architecture}
                      </p>
                    </div>
                  )}

                  {/* Challenges & Resolution */}
                  {selectedProject.challenges && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center space-x-1.5">
                        <Hammer className="w-4 h-4 text-brand" />
                        <span>Core Engineering Challenges //</span>
                      </h4>
                      <p className="text-xs text-text-secondary leading-relaxed font-sans bg-neutral-900/60 p-3.5 rounded-xl border border-white/5">
                        {selectedProject.challenges}
                      </p>
                    </div>
                  )}

                  {/* Lessons Learned */}
                  {selectedProject.lessonsLearned && (
                    <div className="space-y-2 bg-emerald-500/5 p-4 rounded-2xl border border-emerald-500/10">
                      <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center space-x-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span>Cybersecurity Lessons Learned //</span>
                      </h4>
                      <p className="text-xs text-text-secondary leading-relaxed font-sans">
                        {selectedProject.lessonsLearned}
                      </p>
                    </div>
                  )}

                  {/* Tech Badges Grid */}
                  {selectedProject.techBadges && (
                    <div className="space-y-2 pt-2">
                      <h4 className="text-[10px] font-bold font-mono text-text-muted uppercase tracking-widest">Tech Stack Alignment //</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.techBadges.map((badge, idx) => (
                          <span key={idx} className="bg-neutral-900 text-text-secondary text-[9px] font-mono px-2.5 py-1 rounded-md border border-white/5 font-semibold">
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {/* Modal Footer Links */}
                <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-white/5">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-display text-xs font-semibold uppercase tracking-wider text-white bg-neutral-900 hover:bg-neutral-800 border border-border-subtle px-5 py-3 rounded-xl transition-all flex items-center space-x-2 cursor-pointer"
                    >
                      <Github className="w-4 h-4" />
                      <span>Explore Repository</span>
                    </a>
                  )}

                  {selectedProject.playUrl && (
                    <a
                      href={selectedProject.playUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-display text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-brand to-brand-hover px-5 py-3 rounded-xl hover:shadow-[0_4px_15px_rgba(255,77,90,0.3)] transition-all flex items-center space-x-2 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Launch Narrative</span>
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="font-display text-xs font-semibold uppercase tracking-wider text-text-secondary hover:text-white px-5 py-3 rounded-xl hover:bg-white/5 transition-all ml-auto cursor-pointer"
                  >
                    Close Overview
                  </button>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
