import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { GraduationCap, Award, BookOpen, Clock, University } from 'lucide-react';
import { education } from '../data';

export default function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 85, damping: 18 } }
  };

  return (
    <section id="education" className="py-24 bg-bg-primary relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="glow-red w-[300px] h-[300px] -bottom-20 -left-20 opacity-15" />
      <div className="glow-subtle w-[400px] h-[400px] top-10 right-0 opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
          <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold font-mono">ACADEMIC FOUNDATIONS //</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education Timeline
          </h2>
          <div className="h-[2px] w-12 bg-brand mx-auto mt-4" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative pl-8 md:pl-12 pb-6 border-l-2 border-brand/20 last:pb-0 group"
            >
              {/* Timeline Bullet Node with Hover Pulse */}
              <div className="absolute -left-[11px] top-0.5 w-5 h-5 rounded-full bg-bg-primary border-2 border-brand flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
                <div className="w-1.5 h-1.5 rounded-full bg-brand group-hover:animate-ping" />
              </div>

              {/* Main Education Showcase Card */}
              <div className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden transition-all duration-500">
                {/* Background watermarked Graduation Cap */}
                <div className="absolute right-6 top-6 text-white/[0.02] pointer-events-none">
                  <GraduationCap className="w-40 h-40" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-8 space-y-4">
                    {/* Header */}
                    <div className="space-y-1">
                      <span className="font-mono text-[11px] text-brand uppercase tracking-widest font-bold flex items-center space-x-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{edu.duration}</span>
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight group-hover:text-brand transition-colors">
                        {edu.degree}
                      </h3>
                    </div>

                    {/* Institution */}
                    <div className="space-y-2 text-text-secondary text-sm sm:text-base">
                      <div className="flex items-center space-x-2.5">
                        <University className="w-4 h-4 text-brand/80" />
                        <span className="font-medium text-white">{edu.institution}</span>
                      </div>
                      <div className="flex items-center space-x-2.5 font-mono text-xs pl-6 text-text-muted uppercase">
                        <span>Affiliated with</span>
                        <span className="text-white/80">{edu.university}</span>
                      </div>
                    </div>

                    {/* Paper Pending Status Callout */}
                    {edu.pendingPaper && (
                      <div className="bg-yellow-500/10 border border-yellow-500/20 px-4 py-3 rounded-2xl flex items-start space-x-2.5 max-w-lg mt-4">
                        <BookOpen className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-yellow-300 uppercase tracking-wider font-mono">Academic Status</p>
                          <p className="text-[11px] sm:text-xs text-text-secondary mt-0.5 leading-relaxed">{edu.pendingPaper}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* CGPA Right Block */}
                  {edu.cgpa && (
                    <div className="md:col-span-4 flex flex-col items-start md:items-end justify-center h-full md:border-l border-border-subtle md:pl-8 space-y-2">
                      <div className="flex items-center space-x-2 md:space-x-0 md:flex-col md:items-end">
                        <div className="p-2 bg-brand/10 text-brand rounded-xl mb-1 shrink-0">
                          <Award className="w-5 h-5" />
                        </div>
                        <div className="md:text-right">
                          <p className="font-mono text-[10px] text-text-muted tracking-widest uppercase">Cumulative Score</p>
                          <p className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-0.5">
                            {edu.cgpa} <span className="text-xs font-mono font-medium text-text-muted">/ 10.00</span>
                          </p>
                        </div>
                      </div>

                      {/* Semester badge */}
                      <span className="bg-neutral-900 border border-border-subtle px-3 py-1 rounded-full text-[11px] font-mono text-brand font-semibold uppercase tracking-wider md:self-end">
                        {edu.semester} Passed
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
