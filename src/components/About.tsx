import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { FolderGit2, Code2, Cpu, BrainCircuit, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { personalInfo, stats } from '../data';

// Dynamic animated counter component
function StatCounter({ value, suffix, duration = 1.5 }: { value: string; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const target = parseInt(value, 10);

  useEffect(() => {
    if (isInView && !isNaN(target)) {
      let start = 0;
      const end = target;
      if (start === end) return;

      const totalMiliseconds = duration * 1000;
      const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) {
          clearInterval(timer);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="font-display font-bold text-4xl sm:text-5xl text-brand">
      {isNaN(target) ? value : count}
      {suffix}
    </span>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FolderGit2':
        return <FolderGit2 className="w-6 h-6 text-brand" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-brand" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-brand" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-6 h-6 text-brand" />;
      default:
        return <BrainCircuit className="w-6 h-6 text-brand" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 80, damping: 15 } }
  };

  return (
    <section id="about" className="py-24 bg-bg-secondary relative overflow-hidden">
      {/* Glow Backdrops */}
      <div className="glow-red w-[400px] h-[400px] top-1/2 left-0 -translate-y-1/2 opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10" ref={containerRef}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
        >
          {/* Left Side: About Text Description */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div variants={itemVariants} className="space-y-2">
              <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">ABOUT ME //</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Securing Enterprise Infrastructure from Edge to Core.
              </h2>
            </motion.div>
 
            <motion.div variants={itemVariants} className="text-text-secondary space-y-4 leading-relaxed text-sm md:text-base font-sans">
              <p>{personalInfo.bio}</p>
              <p>
                As a computer science student, I dedicate my non-academic hours to rigorous self-study, labbing networking environments on Packet Tracer and configuring enterprise services in Red Hat Enterprise Linux. This dual path enables me to gain strong academic foundations while building immediate, actionable skills in cloud computing, security compliance, and system automation.
              </p>
            </motion.div>

            {/* Current Focus Card */}
            <motion.div
              variants={itemVariants}
              className="glass-card p-5 rounded-2xl border border-brand/20 bg-neutral-950/40 space-y-3 shadow-md"
            >
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-brand/10 text-brand rounded-lg">
                  <Cpu className="w-4 h-4" />
                </div>
                <h4 className="font-display font-semibold text-white text-xs uppercase tracking-wider">Current Technical Focus</h4>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed font-sans">
                Active preparation for my <strong className="text-white font-semibold">CCNA (Routing & Switching)</strong> and <strong className="text-white font-semibold">RHCSA (System Admin)</strong> examinations. Simultaneously automating security playbooks with <strong className="text-white font-semibold">Python & Bash</strong> and studying AWS Cloud security configurations alongside L1 SOC alert triage protocols.
              </p>
            </motion.div>

            {/* Availability details */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h4 className="font-display font-semibold text-white text-xs tracking-wide uppercase">Core Target Domains:</h4>
              <div className="flex flex-wrap gap-2.5">
                {personalInfo.openTo.map((domain, i) => (
                  <span
                    key={i}
                    className="bg-neutral-900 border border-border-subtle hover:border-brand/30 px-3 py-1.5 rounded-lg text-[10px] font-semibold text-text-secondary hover:text-white transition-all duration-300 flex items-center space-x-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                    <span>{domain}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side: Bento Style Stats Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between h-44 group relative overflow-hidden border border-border-subtle hover:border-brand/35 transition-colors duration-300 shadow-xl"
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              >
                {/* Accent Top Dot */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-neutral-900 border border-border-subtle rounded-xl group-hover:border-brand/20 transition-colors">
                    {getIcon(stat.icon)}
                  </div>
                  <span className="font-mono text-[9px] text-text-muted group-hover:text-brand transition-colors tracking-widest uppercase">
                    METRIC_{idx+1}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline space-x-0.5">
                    <StatCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-text-secondary mt-1 tracking-wide leading-tight">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Special Callout Block bridging stats */}
            <motion.div
              variants={itemVariants}
              className="col-span-2 glass-card p-5 rounded-2xl border border-border-subtle flex items-center space-x-4 bg-gradient-to-r from-neutral-950/40 to-neutral-900/40"
            >
              <div className="p-2.5 bg-brand/10 text-brand rounded-xl">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-display font-semibold text-white text-xs uppercase tracking-wider">High Integrity Profile</h5>
                <p className="text-[11px] text-text-secondary leading-normal mt-0.5">
                  Excellent academic integrity and commitment to enterprise security standard operations (ISO/IEC).
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
