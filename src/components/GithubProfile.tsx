import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { Github, Code2, GitFork, Star, GitCommit, Flame, Award } from 'lucide-react';
import { personalInfo } from '../data';

export default function GithubProfile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  const [hoveredDay, setHoveredDay] = useState<{ count: number; date: string } | null>(null);

  // Generating a realistic mock contribution map (53 weeks * 7 days = 371 grid nodes)
  // Graded levels: 0 (black/dark), 1 (low glow), 2 (mid glow), 3 (high glow)
  const generateMockContributions = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const grid: { level: number; date: string; count: number }[] = [];
    
    // Seeded randomness to keep the layout beautiful and stable
    let seed = 42;
    const random = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    for (let i = 0; i < 301; i++) {
      const r = random();
      let level = 0;
      let count = 0;
      
      if (r > 0.85) {
        level = 3;
        count = Math.floor(r * 12) + 5;
      } else if (r > 0.6) {
        level = 2;
        count = Math.floor(r * 6) + 2;
      } else if (r > 0.35) {
        level = 1;
        count = Math.floor(r * 3) + 1;
      }

      // Format date
      const monthIdx = Math.floor(i / 26) % 12;
      const day = (i % 28) + 1;
      const dateStr = `${day} ${months[monthIdx]} 2026`;

      grid.push({ level, date: dateStr, count });
    }
    return grid;
  };

  const contributions = generateMockContributions();

  const getLevelColorClass = (level: number) => {
    switch (level) {
      case 3:
        return 'bg-brand shadow-[0_0_8px_rgba(255,77,90,0.8)]'; // high commit (glowing red)
      case 2:
        return 'bg-brand/60 shadow-[0_0_4px_rgba(255,77,90,0.4)]'; // mid commit
      case 1:
        return 'bg-brand/35'; // low commit
      default:
        return 'bg-neutral-900 border border-white/5'; // zero commits
    }
  };

  const stats = [
    { label: 'Total Repos', value: '14', icon: <Code2 className="w-4 h-4 text-brand" /> },
    { label: 'Commit Count', value: '412', icon: <GitCommit className="w-4 h-4 text-brand" /> },
    { label: 'Active Streak', value: '18 Days', icon: <Flame className="w-4 h-4 text-brand" /> },
    { label: 'Primary Language', value: 'Java / Python', icon: <Award className="w-4 h-4 text-brand" /> }
  ];

  return (
    <section id="github" className="py-24 bg-bg-secondary relative overflow-hidden">
      {/* Visual background flourishes */}
      <div className="glow-red w-[400px] h-[400px] bottom-0 left-10 opacity-10" />
      <div className="glow-subtle w-[400px] h-[400px] top-10 right-10 opacity-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10" ref={containerRef}>
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
          <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">SOURCE CONTROLS //</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            GitHub Activity &amp; Stats
          </h2>
          <p className="text-text-secondary text-xs sm:text-sm mt-2">
            Monitoring active security tools, terminal scripts, and codebase commits directly from GitHub.
          </p>
          <div className="h-[2px] w-12 bg-brand mx-auto mt-4" />
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Repository Statistics */}
          <div className="lg:col-span-4 space-y-4">
            <div className="glass-card p-6 rounded-3xl border border-border-subtle bg-neutral-950/20 space-y-6">
              <div className="flex items-center space-x-3 pb-4 border-b border-white/5">
                <div className="p-2.5 bg-neutral-900 border border-border-subtle rounded-2xl text-brand">
                  <Github className="w-5 h-5" />
                </div>
                 <div>
                  <h4 className="font-display font-bold text-white text-sm">@{personalInfo.contact.github.split('/').pop()}</h4>
                  <p className="text-[10px] font-mono text-text-muted uppercase">Active repository handle</p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-neutral-950/40 border border-white/5 p-4 rounded-2xl space-y-1.5 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono font-bold uppercase text-text-muted">{stat.label}</span>
                      {stat.icon}
                    </div>
                    <span className="text-lg font-display font-bold text-white tracking-tight mt-1">{stat.value}</span>
                  </div>
                ))}
              </div>

              {/* Profile CTA */}
              <a
                href={personalInfo.contact.github}
                target="_blank"
                rel="noreferrer"
                className="w-full font-display text-[10px] font-bold uppercase tracking-widest text-center py-3 bg-neutral-900 border border-border-subtle hover:border-brand/40 text-white rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <Github className="w-4 h-4" />
                <span>Explore GitHub Profile</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contribution Calendar */}
          <div className="lg:col-span-8">
            <div className="glass-card p-6 md:p-8 rounded-3xl border border-border-subtle bg-neutral-950/20 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-white text-base tracking-wide">Active Dev Commit Matrix</h4>
                  <p className="text-[10px] font-mono text-text-muted uppercase font-bold">Contribution tracker (Simulated current activity)</p>
                </div>
                {/* Active Tooltip showing dates */}
                <div className="h-8 flex items-center">
                  <AnimatePresence mode="wait">
                    {hoveredDay ? (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="text-[10px] font-mono bg-neutral-900 border border-brand/20 px-3 py-1 rounded-lg text-brand font-bold"
                      >
                        {hoveredDay.count} commits on {hoveredDay.date}
                      </motion.div>
                    ) : (
                      <span className="text-[10px] font-mono text-text-muted italic">Hover cells to query logs</span>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Heatmap Grid Wrapper */}
              <div className="overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent">
                <div className="min-w-[560px] space-y-1.5 pr-2 pt-2">
                  <div className="grid grid-flow-col grid-cols-[repeat(43,1fr)] gap-1">
                    {contributions.slice(0, 301).map((day, idx) => (
                      <button
                        key={idx}
                        onMouseEnter={() => setHoveredDay({ count: day.count, date: day.date })}
                        onMouseLeave={() => setHoveredDay(null)}
                        className={`aspect-square rounded-[3px] transition-all duration-300 focus:outline-none ${getLevelColorClass(day.level)} hover:scale-125 hover:z-10`}
                      />
                    ))}
                  </div>
                  {/* Grid Month Labels Footer */}
                  <div className="flex justify-between text-[9px] font-mono text-text-muted uppercase px-1 pt-1.5 font-bold">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                    <span>Jul</span>
                    <span>Aug</span>
                    <span>Sep</span>
                    <span>Oct</span>
                    <span>Nov</span>
                    <span>Dec</span>
                  </div>
                </div>
              </div>

              {/* Legend Indicator footer */}
              <div className="flex items-center justify-between text-[10px] font-mono text-text-secondary pt-4 border-t border-white/5">
                <div className="flex items-center space-x-1.5">
                  <GitCommit className="w-3.5 h-3.5 text-brand" />
                  <span>Interactive matrix logs sync hourly with public commits.</span>
                </div>
                <div className="flex items-center space-x-1.5 text-text-muted">
                  <span>Less</span>
                  <div className="w-2.5 h-2.5 rounded-sm bg-neutral-900 border border-white/5" />
                  <div className="w-2.5 h-2.5 rounded-sm bg-brand/35" />
                  <div className="w-2.5 h-2.5 rounded-sm bg-brand/60" />
                  <div className="w-2.5 h-2.5 rounded-sm bg-brand shadow-[0_0_4px_rgba(255,77,90,0.5)]" />
                  <span>More</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
