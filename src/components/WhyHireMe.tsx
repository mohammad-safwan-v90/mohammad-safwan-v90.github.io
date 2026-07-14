import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Brain, ShieldAlert, RotateCw, Terminal, Users, Cpu, ShieldCheck } from 'lucide-react';
import { whyHireMe } from '../data';

export default function WhyHireMe() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain':
        return <Brain className="w-6 h-6 text-brand" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-brand" />;
      case 'RotateCw':
        return <RotateCw className="w-6 h-6 text-brand" />;
      case 'Terminal':
        return <Terminal className="w-6 h-6 text-brand" />;
      case 'Users':
        return <Users className="w-6 h-6 text-brand" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-brand" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-brand" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <section id="why-hire" className="py-24 bg-bg-primary relative overflow-hidden" ref={ref}>
      {/* Decorative Blur Backdrops */}
      <div className="glow-red w-[500px] h-[500px] -top-10 -left-10 opacity-10" />
      <div className="glow-subtle w-[400px] h-[400px] bottom-10 right-10 opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header section */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
          <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">RECRUITER VALUE PROPOSITION //</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Why Hire Me?
          </h2>
          <p className="text-text-secondary text-sm sm:text-base mt-2">
            Translating academic computer science foundations into scalable enterprise IT value.
          </p>
          <div className="h-[2px] w-12 bg-brand mx-auto mt-4" />
        </div>

        {/* Bento/Grid Layout of Reasons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {whyHireMe.map((reason, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className="glass-card p-6 md:p-8 rounded-3xl border border-border-subtle hover:border-brand/35 transition-colors duration-300 flex flex-col space-y-5 h-full relative group overflow-hidden shadow-lg"
            >
              {/* Card Hover Ambient Light */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Accent Line */}
              <div className="absolute top-0 left-0 w-full h-[2.5px] bg-gradient-to-r from-transparent via-brand to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              {/* Icon Panel */}
              <div className="flex items-center justify-between">
                <div className="p-3 bg-neutral-900 border border-border-subtle group-hover:border-brand/20 text-brand rounded-2xl transition-colors">
                  {getIcon(reason.icon)}
                </div>
                <span className="font-mono text-[9px] text-text-muted group-hover:text-brand transition-colors tracking-widest uppercase">
                  VALUE_ASSET_0{idx + 1}
                </span>
              </div>

              {/* Content Description */}
              <div className="space-y-2 flex-1">
                <h3 className="font-display font-bold text-white text-base md:text-lg group-hover:text-brand transition-colors tracking-wide">
                  {reason.title}
                </h3>
                <p className="text-text-secondary text-xs sm:text-sm leading-relaxed font-sans">
                  {reason.description}
                </p>
              </div>

            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
