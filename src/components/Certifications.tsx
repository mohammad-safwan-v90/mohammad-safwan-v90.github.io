import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Compass, BookOpen, ChevronRight, ShieldCheck } from 'lucide-react';
import { certifications } from '../data';

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const currentTraining = certifications.filter((c) => c.status === 'ongoing');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 35, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 90, damping: 15 } }
  };

  return (
    <section id="certifications" className="py-24 bg-bg-secondary relative overflow-hidden" ref={ref}>
      {/* Background ambient light glowing effects */}
      <div className="glow-red w-[400px] h-[400px] bottom-10 left-10 opacity-15" />
      <div className="glow-subtle w-[400px] h-[400px] top-1/4 right-0 opacity-15" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
          <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">PROFESSIONAL ACCREDITATIONS //</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Active Certification Milestones
          </h2>
          <div className="h-[2px] w-12 bg-brand mx-auto mt-4" />
          <p className="text-text-secondary text-xs sm:text-sm mt-3 font-sans">
            Undergoing structured study programs, configuring active sandboxes, and tackling lessons systematically.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-16"
        >
          {/* Active & Ongoing Professional Certification Training */}
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-white/5 pb-5">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-brand/15 text-brand rounded-xl">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider">Milestone Verification Matrix</h3>
                  <p className="text-xs text-text-muted font-mono uppercase mt-0.5 font-bold">Direct tracking of ongoing cyber certifications</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {currentTraining.map((cert) => (
                <motion.div
                  key={cert.name}
                  variants={itemVariants}
                  className="glass-card p-6 md:p-8 rounded-3xl border border-border-subtle flex flex-col justify-between group relative overflow-hidden transition-all duration-500 hover:shadow-[0_10px_30px_rgba(255,77,90,0.12)] hover:border-brand/35"
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="bg-brand/10 border border-brand/20 px-3 py-1 rounded-lg text-[10px] font-mono text-brand font-bold uppercase tracking-wider">
                        {cert.code}
                      </span>
                      <span className="font-mono text-[9px] text-brand uppercase tracking-widest flex items-center space-x-1.5 bg-brand/5 border border-brand/10 px-2.5 py-0.5 rounded-full font-bold">
                        <span className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
                        <span>Active Study Program</span>
                      </span>
                    </div>

                    <div>
                      <h4 className="font-display font-bold text-white text-lg md:text-xl group-hover:text-brand transition-colors leading-snug">
                        {cert.name}
                      </h4>
                      <p className="text-text-secondary text-xs leading-relaxed font-sans mt-2">
                        {cert.description}
                      </p>
                    </div>

                    {/* Cyber Milestone Board */}
                    <div className="bg-neutral-950/40 p-4 rounded-2xl border border-white/5 space-y-3.5 text-xs font-mono">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-1">
                        <span className="text-text-muted text-[10px] uppercase font-bold tracking-wider sm:w-1/3 shrink-0">Current Module:</span>
                        <span className="text-white font-medium sm:w-2/3 leading-relaxed">{cert.currentModule}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-start gap-1 pt-2.5 border-t border-white/5">
                        <span className="text-text-muted text-[10px] uppercase font-bold tracking-wider sm:w-1/3 shrink-0">Sessions Done:</span>
                        <span className="text-brand font-bold sm:w-2/3">{cert.lessonsCompleted}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-start gap-1 pt-2.5 border-t border-white/5">
                        <span className="text-text-muted text-[10px] uppercase font-bold tracking-wider sm:w-1/3 shrink-0">Next Milestone:</span>
                        <span className="text-emerald-400 font-medium sm:w-2/3">{cert.nextMilestone}</span>
                      </div>
                      {cert.estimatedCompletion && (
                        <div className="flex flex-col sm:flex-row sm:items-start gap-1 pt-2.5 border-t border-white/5">
                          <span className="text-text-muted text-[10px] uppercase font-bold tracking-wider sm:w-1/3 shrink-0">Est. Exam:</span>
                          <span className="text-orange-400 font-semibold sm:w-2/3">{cert.estimatedCompletion}</span>
                        </div>
                      )}
                    </div>

                    {/* Learning Objectives List */}
                    {cert.learningObjectives && (
                      <div className="space-y-2.5 pt-4 border-t border-white/5">
                        <h5 className="font-display font-bold text-[10px] uppercase text-white tracking-wider flex items-center space-x-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-brand" />
                          <span>Learning Objectives //</span>
                        </h5>
                        <ul className="space-y-2 pl-1">
                          {cert.learningObjectives.map((obj, oIdx) => (
                            <li key={oIdx} className="text-xs text-text-secondary flex items-start space-x-2 leading-relaxed">
                              <span className="w-1 h-1 rounded-full bg-brand shrink-0 mt-2" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
