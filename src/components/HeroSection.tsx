import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  ExternalLink,
  FolderGit2,
  Mail,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { SectionId } from '../types/portfolio';
import { SOC_EASE, StaggerCard, StaggerGrid } from './MotionPrimitives';
import { ProfileAvatar } from './ProfileAvatar';

interface HeroSectionProps {
  onNavigate: (sectionId: SectionId) => void;
  onTriggerResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onTriggerResume,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#24334D]/80 bg-[#080D18] soc-grid-bg"
    >
      <div className="soc-radial-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12">
          {/* Left Column: Identity, Headline, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 sm:gap-5 mb-6">
              <ProfileAvatar
                sizeClass="h-18 w-18 sm:h-22 sm:w-22"
                shape="circle"
                textSizeClass="text-2xl"
              />
              <div>
                <p className="font-mono text-xs font-medium tracking-wider text-[#22D3EE]">
                  Cybersecurity Portfolio
                </p>
                <p className="mt-0.5 text-sm text-[#94A3B8]">
                  {siteContent.personal.location}
                </p>
              </div>
            </div>

            <h1
              id="hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC] leading-[1.12] text-balance"
            >
              {siteContent.personal.fullName}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-xl sm:text-2xl font-semibold text-[#22D3EE]">
                {siteContent.personal.headline}
              </span>
            </div>

            <p className="mt-3 font-mono text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              {siteContent.personal.supportingLine}
            </p>

            <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              {siteContent.hero.intro}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-3 text-sm font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {siteContent.resume.enabled && siteContent.resume.viewUrl ? (
                <>
                  <a
                    href={siteContent.resume.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#0D1628] px-5 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <span>View Resume</span>
                  </a>
                  <a
                    href={siteContent.resume.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#0D1628] px-5 py-3 text-sm font-semibold text-[#CBD5E1] hover:border-[#22D3EE] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                  <a
                    href={siteContent.resume.printUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={siteContent.resume.printInstruction}
                    aria-label="Print Resume in Google Drive PDF viewer (opens in new tab)"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#22D3EE]/45 bg-[#111D32] px-5 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#22D3EE] hover:bg-[#162540] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Printer className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <span>Print Resume</span>
                  </a>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onTriggerResume}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#0D1628] px-5 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span>Resume Options</span>
                </button>
              )}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18] px-5 py-3 text-sm font-semibold text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              {siteContent.personal.githubUrl?.trim() && (
                <a
                  href={siteContent.personal.githubUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Mohammad Safwan GitHub profile (opens in new tab)"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#22D3EE]/45 bg-[#0D1628] px-5 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#22D3EE] hover:bg-[#111D32] transition-colors whitespace-nowrap shrink-0"
                >
                  <FolderGit2 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                </a>
              )}
            </div>

            {siteContent.resume.enabled && siteContent.resume.printUrl && (
              <p className="mt-3 flex items-center gap-2 text-xs text-[#94A3B8]">
                <Printer className="h-3.5 w-3.5 text-[#22D3EE] shrink-0" aria-hidden="true" />
                <span>{siteContent.resume.printInstruction}</span>
              </p>
            )}
          </motion.div>

          {/* Right Column: Subtle Security Operations & Topology Illustration */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: SOC_EASE }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full overflow-hidden rounded-2xl border border-[#24334D] bg-[#0D1628]/90 p-6 flex flex-col justify-between soc-card-glow">
              {/* Restrained ambient cyan glow behind SVG topology */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.22, 0.42] }
                }
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-x-10 top-14 h-44 rounded-full bg-[#22D3EE]/10 blur-2xl"
              />

              <div className="relative flex items-center justify-between gap-2 pb-4 border-b border-[#24334D]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-[#F8FAFC]">
                    Defensive Security Focus
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  SOC L1 Track
                </span>
              </div>

              {/* Clean Architectural SVG Diagram with subtle node & line animations */}
              <div className="relative my-5 flex items-center justify-center">
                <svg
                  viewBox="0 0 420 260"
                  className="w-full h-auto max-w-[400px]"
                  role="img"
                  aria-label="Diagram illustrating defensive security workflow from endpoint events and network packets to integrity analysis and incident reporting"
                >
                  <defs>
                    <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.09" />
                    </linearGradient>
                  </defs>

                  {/* Outer topological guide rings */}
                  <motion.circle
                    cx="210"
                    cy="130"
                    r="102"
                    fill="none"
                    stroke="#24334D"
                    strokeDasharray="4 5"
                    strokeWidth="1"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { strokeOpacity: [0.45, 0.9] }
                    }
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                    }}
                  />
                  <motion.circle
                    cx="210"
                    cy="130"
                    r="68"
                    fill="none"
                    stroke="#22D3EE"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { strokeOpacity: [0.2, 0.55] }
                    }
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Connecting topology lines */}
                  <motion.line
                    x1="76"
                    y1="58"
                    x2="176"
                    y2="112"
                    stroke="#3B82F6"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: SOC_EASE }}
                  />
                  <motion.line
                    x1="76"
                    y1="202"
                    x2="176"
                    y2="148"
                    stroke="#3B82F6"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.22, ease: SOC_EASE }}
                  />
                  <motion.line
                    x1="244"
                    y1="112"
                    x2="344"
                    y2="58"
                    stroke="#22D3EE"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.29, ease: SOC_EASE }}
                  />
                  <motion.line
                    x1="244"
                    y1="148"
                    x2="344"
                    y2="202"
                    stroke="#22D3EE"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.36, ease: SOC_EASE }}
                  />

                  {/* Subtle animated network node junction dots */}
                  {[
                    { cx: 132, cy: 88, color: '#3B82F6', delay: 0 },
                    { cx: 132, cy: 172, color: '#3B82F6', delay: 1.1 },
                    { cx: 288, cy: 88, color: '#22D3EE', delay: 0.5 },
                    { cx: 288, cy: 172, color: '#22D3EE', delay: 1.6 },
                  ].map((node, i) => (
                    <motion.circle
                      key={i}
                      cx={node.cx}
                      cy={node.cy}
                      r="3"
                      fill={node.color}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: [0.35, 0.95] }
                      }
                      transition={{
                        duration: 2.8,
                        delay: node.delay,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'easeInOut',
                      }}
                    />
                  ))}

                  {/* Central Defensive Shield Core */}
                  <motion.path
                    d="M210 78L248 94V128C248 154 232 174 210 183C188 174 172 154 172 128V94L210 78Z"
                    fill="url(#shieldGrad)"
                    stroke="#22D3EE"
                    strokeWidth="1.8"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { strokeOpacity: [0.7, 1] }
                    }
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                    }}
                  />
                  <text
                    x="210"
                    y="128"
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="Outfit, sans-serif"
                  >
                    SOC
                  </text>
                  <text
                    x="210"
                    y="145"
                    textAnchor="middle"
                    fill="#22D3EE"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    DEFENSE
                  </text>

                  {/* Top-left Node: Host Telemetry */}
                  <rect x="14" y="34" width="118" height="44" rx="8" fill="#111D32" stroke="#24334D" strokeWidth="1.2" />
                  <text x="73" y="53" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                    Host &amp; File Events
                  </text>
                  <text x="73" y="68" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                    Watchdog / Linux
                  </text>

                  {/* Bottom-left Node: Network Basics */}
                  <rect x="14" y="182" width="118" height="44" rx="8" fill="#111D32" stroke="#24334D" strokeWidth="1.2" />
                  <text x="73" y="201" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                    Network Inspection
                  </text>
                  <text x="73" y="216" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                    TCP/IP · DNS · Nmap
                  </text>

                  {/* Top-right Node: Detection */}
                  <rect x="288" y="34" width="118" height="44" rx="8" fill="#111D32" stroke="#24334D" strokeWidth="1.2" />
                  <text x="347" y="53" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                    Integrity &amp; Entropy
                  </text>
                  <text x="347" y="68" textAnchor="middle" fill="#22D3EE" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                    SHA-256 · Scoring
                  </text>

                  {/* Bottom-right Node: Investigation */}
                  <rect x="288" y="182" width="118" height="44" rx="8" fill="#111D32" stroke="#24334D" strokeWidth="1.2" />
                  <text x="347" y="201" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                    Alert &amp; Remediation
                  </text>
                  <text x="347" y="216" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                    MITRE · Evidence
                  </text>
                </svg>
              </div>

              <div className="relative pt-4 border-t border-[#24334D] flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
                <span>Target Roles:</span>
                <span className="font-mono text-[#F8FAFC]">
                  SOC Analyst L1 · Blue Team
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Information Strip */}
        <StaggerGrid className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {siteContent.hero.highlights.map((item) => (
            <StaggerCard
              key={item.label}
              hoverLift
              className="rounded-xl border border-[#24334D] bg-[#0D1628]/85 p-4 hover:border-[#22D3EE]/45 soc-card-glow"
            >
              <p className="font-mono text-[11px] font-medium text-[#22D3EE]">
                {item.label}
              </p>
              <p className="mt-1 text-base font-semibold text-[#F8FAFC]">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-[#94A3B8]">{item.detail}</p>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};
