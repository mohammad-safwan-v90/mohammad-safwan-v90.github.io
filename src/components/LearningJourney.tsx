import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Calendar, Award, Sparkles, ShieldCheck, ChevronRight, CheckCircle2, Circle } from 'lucide-react';

export default function LearningJourney() {
  const [activeTab, setActiveTab] = useState<'current' | 'roadmap'>('current');
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  // 1. Concise Monthly Timeline Data (Month, Topic, Description, Current Milestone)
  const currentTimeline = [
    {
      month: 'Jan 2026',
      topic: 'CCNA & Routing Fundamentals',
      desc: 'Configuring Virtual LANs, subnet structures (VLSM), DHCP servers, and dynamic routing (OSPF) on Packet Tracer.',
      milestone: 'Completed Cisco Core Networks Lab Module',
      icon: 'Network'
    },
    {
      month: 'Feb 2026',
      topic: 'Linux Enterprise Administration',
      desc: 'Configuring local server security, system permissions (ACLs), user accounts, firewall rules, and SSH keys.',
      milestone: 'Completed Red Hat Core Server Configurations',
      icon: 'Server'
    },
    {
      month: 'Mar - Apr 2026',
      topic: 'Bash Scripting & Ansible Automation',
      desc: 'Developing local automation shell scripts to deploy server configurations and manage system services.',
      milestone: 'Active automation playbooks deployed',
      icon: 'Terminal'
    },
    {
      month: 'May 2026',
      topic: 'AWS Network & Cloud Infrastructure',
      desc: 'Deploying secure Virtual Private Clouds (VPCs), custom subnet routes, NAT gateways, and IAM security policies.',
      milestone: 'VPC Secure Cloud Lab established',
      icon: 'Cloud'
    },
    {
      month: 'Jun 2026',
      topic: 'Python Security & Log Analysis',
      desc: 'Writing custom socket port scanners, system file-integrity monitors, and log filter tools from scratch.',
      milestone: 'Custom port scanner successfully compiled',
      icon: 'Code'
    },
    {
      month: 'Jul 2026 +',
      topic: 'SOC Operations & Blue Team Triage',
      desc: 'Diving deep into packet forensics using Wireshark, understanding SIEM flows, and investigating simulated network breaches.',
      milestone: 'Blue Team Incident Response Sandbox online',
      icon: 'Shield'
    }
  ];

  // 2. Future Career Roadmap Data (2026 - 2029+)
  const careerRoadmap = [
    {
      year: '2026',
      title: 'Active Foundations & System Administration',
      status: 'Current Focus',
      certs: ['Cisco CCNA (200-301)', 'Red Hat System Admin (RHCSA)', 'Python & Shell Automation'],
      focus: 'Laying a rock-solid foundation in enterprise routing, switching, Linux security administration, and automation scripting.'
    },
    {
      year: '2027',
      title: 'Advanced Engineering & Cloud Architectures',
      status: 'Planned Milestone',
      certs: ['Red Hat Certified Engineer (RHCE)', 'AWS Solutions Architect Associate', 'CompTIA Security+'],
      focus: 'Transitioning to enterprise-wide infrastructure. Mastering configuration management with Ansible, architecting secure AWS networks, and preparing for security compliance audits.'
    },
    {
      year: '2028',
      title: 'Threat Intel, SIEM & Operations',
      status: 'Future Milestone',
      certs: ['Certified Ethical Hacker (CEH)', 'Splunk Core Certified Power User', 'Microsoft Security Portfolio'],
      focus: 'Specializing in defensive security operations. Learning real-time threat detection, packet inspection, SIEM dashboards, log ingestion, and vulnerability forensics.'
    },
    {
      year: '2029+',
      title: 'Strategic Security & Long-Term Mastery',
      status: 'Long-Term Objective',
      certs: ['CISSP (Strategic Security Standard)', 'OSCP (Optional Offensive Security goal)'],
      focus: 'Stepping into leadership and strategy. Building strong expertise in risk management, security frameworks (NIST, ISO/IEC), and defensive-offensive engineering principles.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 75, damping: 15 } }
  };

  return (
    <section id="journey" className="py-24 bg-bg-primary relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="glow-red w-[450px] h-[450px] top-10 left-10 opacity-10" />
      <div className="glow-red w-[500px] h-[500px] bottom-10 right-10 opacity-15" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10" ref={containerRef}>
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">PREPARATION ROUTE //</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Learning Timeline &amp; Roadmap
          </h2>
          <p className="text-text-secondary text-xs sm:text-sm mt-2 font-sans">
            A structured path charting my active, month-by-month practical training alongside my future multi-year career objectives.
          </p>
          <div className="h-[2px] w-12 bg-brand mx-auto mt-4" />
        </div>

        {/* Tab Selector Widget */}
        <div className="flex justify-center mb-16">
          <div className="bg-neutral-900/80 p-1.5 rounded-full border border-border-subtle flex items-center space-x-1.5 max-w-md w-full">
            <button
              onClick={() => setActiveTab('current')}
              className={`flex-1 font-display text-[10px] font-bold uppercase tracking-wider py-2.5 px-4 rounded-full transition-all duration-300 cursor-pointer ${
                activeTab === 'current'
                  ? 'bg-brand text-white shadow-[0_4px_12px_rgba(255,77,90,0.25)]'
                  : 'text-text-secondary hover:text-white'
              }`}
            >
              Concise Lab Timeline (2026)
            </button>
            <button
              onClick={() => setActiveTab('roadmap')}
              className={`flex-1 font-display text-[10px] font-bold uppercase tracking-wider py-2.5 px-4 rounded-full transition-all duration-300 cursor-pointer ${
                activeTab === 'roadmap'
                  ? 'bg-brand text-white shadow-[0_4px_12px_rgba(255,77,90,0.25)]'
                  : 'text-text-secondary hover:text-white'
              }`}
            >
              Career Roadmap (2026-2029+)
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'current' ? (
            /* 1. Concise Month-by-Month Labs Timeline */
            <motion.div
              key="current"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto relative"
            >
              {/* Timeline central track */}
              <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-brand via-brand/40 to-neutral-900/10 -translate-x-[1px]" />

              <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-10 relative z-10">
                {currentTimeline.map((item, idx) => {
                  const isEven = idx % 2 === 0;
                  return (
                    <div key={idx} className="relative flex flex-col md:flex-row items-start md:items-center">
                      
                      {/* Left Side (Desktop only) */}
                      <div className={`hidden md:block w-1/2 pr-12 text-right ${isEven ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                        {isEven && (
                          <div className="space-y-2">
                            <span className="inline-block bg-neutral-900 border border-brand/20 px-3 py-1 rounded-full text-[9px] font-mono text-brand font-bold uppercase tracking-widest">
                              {item.month}
                            </span>
                            <h3 className="font-display font-bold text-lg text-white">{item.topic}</h3>
                            <p className="text-xs text-text-secondary leading-relaxed max-w-sm ml-auto">{item.desc}</p>
                            <div className="inline-flex items-center space-x-1.5 text-[10px] font-mono text-emerald-400 mt-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Milestone: {item.milestone}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Timeline Central node bullet */}
                      <div className="absolute left-6 md:left-1/2 -translate-x-[17px] z-20">
                        <div className="w-[34px] h-[34px] rounded-full flex items-center justify-center bg-neutral-950 border-2 border-brand text-brand shadow-[0_0_10px_rgba(255,77,90,0.3)] hover:scale-105 transition-transform duration-300">
                          <Calendar className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Right Side (Desktop + Mobile fallback) */}
                      <div className="w-full md:w-1/2 pl-16 md:pl-12 text-left">
                        <div className={`space-y-2 ${isEven ? 'block md:hidden' : 'block'}`}>
                          <span className="inline-block bg-neutral-900 border border-border-subtle px-3 py-1 rounded-full text-[9px] font-mono text-text-secondary font-bold uppercase tracking-widest">
                            {item.month}
                          </span>
                          <h3 className="font-display font-bold text-lg text-white">{item.topic}</h3>
                          <p className="text-xs text-text-secondary leading-relaxed max-w-sm">{item.desc}</p>
                          <div className="inline-flex items-center space-x-1.5 text-[10px] font-mono text-emerald-400 mt-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Milestone: {item.milestone}</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </motion.div>
            </motion.div>
          ) : (
            /* 2. Future Career Roadmap (2026 - 2029+) */
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {careerRoadmap.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, type: 'spring', stiffness: 100 }}
                    className="glass-card p-6 rounded-2xl border border-border-subtle hover:border-brand/30 transition-all duration-300 flex flex-col justify-between space-y-6 relative overflow-hidden group"
                  >
                    {/* Status vertical flag */}
                    <div className="absolute top-0 right-0 h-full w-[3px] bg-gradient-to-b from-brand to-transparent scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
                    
                    <div className="space-y-4">
                      {/* Top bar with year and status badge */}
                      <div className="flex items-center justify-between">
                        <span className="bg-neutral-950 border border-brand/20 px-4 py-1 rounded-lg font-mono text-xs text-brand font-bold tracking-wider">
                          {item.year}
                        </span>
                        
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                          idx === 0 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                            : 'bg-neutral-900 text-text-secondary border-white/5'
                        }`}>
                          {item.status}
                        </span>
                      </div>

                      {/* Main Topic and Focus */}
                      <div className="space-y-1.5">
                        <h3 className="font-display font-bold text-white text-base tracking-wide group-hover:text-brand transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-text-secondary leading-relaxed font-sans pt-1">
                          {item.focus}
                        </p>
                      </div>
                    </div>

                    {/* Certifications Target Checklist */}
                    <div className="space-y-2.5 pt-4 border-t border-white/5">
                      <h4 className="font-display font-semibold text-white text-[10px] uppercase tracking-wider flex items-center space-x-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                        <span>Roadmap Certifications //</span>
                      </h4>
                      <div className="grid grid-cols-1 gap-1.5">
                        {item.certs.map((cert, cIdx) => (
                          <div key={cIdx} className="flex items-center space-x-2 text-[11px] text-text-secondary font-mono">
                            <ChevronRight className="w-3 h-3 text-brand shrink-0" />
                            <span className="truncate" title={cert}>{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
