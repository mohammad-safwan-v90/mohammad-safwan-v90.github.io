import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Phone, ArrowRight, Download, Terminal, Network, ShieldCheck, Sparkles } from 'lucide-react';
import { personalInfo } from '../data';
import StatusLED from './StatusLED';

interface HeroProps {
  onViewResume: () => void;
  triggerToast: (title: string, message: string, type: 'success' | 'info' | 'warning', iconType?: 'mail' | 'whatsapp' | 'phone' | 'success') => void;
}

export default function Hero({ onViewResume, triggerToast }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [terminalText, setTerminalText] = useState('');
  const [terminalLineIndex, setTerminalLineIndex] = useState(0);

  // Typewriter state for Hero subtitle roles
  const roles = [
    'Security Operations (SOC)',
    'Network Security (CCNA)',
    'Linux System Admin (RHCSA)',
    'Python & Automation Scripting',
    'Cloud Security (AWS)',
    'Threat Hunting & Defense'
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const isBlinking = currentText === roles[currentRoleIndex] || currentText === '';

  // Typewriter effect for roles
  useEffect(() => {
    const role = roles[currentRoleIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (currentText.length < role.length) {
        timer = setTimeout(() => {
          setCurrentText(role.substring(0, currentText.length + 1));
        }, 60); // typing speed around 60ms
      } else {
        // Pause for 2 seconds before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    } else {
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(role.substring(0, currentText.length - 1));
        }, 30); // delete speed 30ms (quicker UX)
      } else {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  const terminalLines = [
    'safwan@sec-ops-terminal:~$ init_cybersecurity_agent',
    'Loading Security & Network Core Modules... SUCCESS',
    'Linux Sysadmin Tools (RHCSA/RHCE) initialized.',
    'Ansible Engine & Secure VPC Tunnel established... OK',
    'python3 -m pip install threat_intelligence_feed',
    'Safwan is available for Paid Cybersecurity Internships!',
    'READY TO PROTECT & DEFEND.'
  ];

  // Simple typing effect for simulated console
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (terminalLineIndex < terminalLines.length) {
      const line = terminalLines[terminalLineIndex];
      let currentChar = 0;
      
      const typeChar = () => {
        if (currentChar <= line.length) {
          setTerminalText(line.substring(0, currentChar));
          currentChar++;
          timer = setTimeout(typeChar, 35);
        } else {
          timer = setTimeout(() => {
            setTerminalLineIndex(prev => prev + 1);
          }, 1000);
        }
      };
      
      typeChar();
    } else {
      timer = setTimeout(() => {
        setTerminalLineIndex(0);
        setTerminalText('');
      }, 5000);
    }

    return () => clearTimeout(timer);
  }, [terminalLineIndex]);

  const emailSubject = "Opportunity to Connect";
  const emailBody = `Hello Mohammed Safwan,

I hope you're doing well.

Company:
Position:
Location:

Message:


Kind regards,`;

  const emailMailtoUrl = `mailto:${personalInfo.contact.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, href: personalInfo.contact.github, label: 'GitHub' },
    { icon: <Linkedin className="w-5 h-5" />, href: personalInfo.contact.linkedin, label: 'LinkedIn' },
    { icon: <Mail className="w-5 h-5" />, href: emailMailtoUrl, label: 'Email' },
    { icon: <Phone className="w-5 h-5" />, href: personalInfo.contact.whatsapp, label: 'WhatsApp' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 85, damping: 18 } }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen bg-bg-primary flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Dynamic Glowing Accents */}
      <div className="glow-red w-[500px] h-[500px] -top-10 -left-10 opacity-60" />
      <div className="glow-red w-[600px] h-[600px] -bottom-40 -right-20 opacity-40" />
      <div className="glow-subtle w-[800px] h-[800px] top-1/4 left-1/3 opacity-30" />

      {/* Floating Subtle Particles / Background Shapes */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[15%] left-[10%] w-3 h-3 rounded-full bg-brand animate-ping" style={{ animationDuration: '3s' }} />
        <div className="absolute top-[60%] left-[85%] w-2 h-2 rounded-full bg-white animate-pulse" />
        <div className="absolute top-[80%] left-[15%] w-4 h-4 border border-brand/40 rotate-45 animate-spin" style={{ animationDuration: '10s' }} />
        <div className="absolute top-[25%] right-[20%] w-6 h-6 border border-white/10 rounded-full animate-bounce" style={{ animationDuration: '6s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left Side: Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Availability Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 rounded-full mb-6 w-fit">
            <StatusLED className="h-2.5 w-2.5" />
            <span className="font-mono text-[10px] md:text-xs text-emerald-400 font-bold tracking-wider uppercase">
              Available for Paid Internship | Entry-Level Cybersecurity Roles
            </span>
          </motion.div>

          <motion.h3
            variants={itemVariants}
            className="font-display text-text-secondary text-lg md:text-xl font-medium mb-2 tracking-wide"
          >
            Hello,
          </motion.h3>

          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4 leading-[1.1]"
          >
            I'm <span className="text-shimmer font-extrabold">Mohammed Safwan</span>
            <br />
            <span className="text-brand">Shaukat Ainarkar</span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-white/95 tracking-wide mb-5 flex flex-col md:flex-row md:items-center gap-1.5 md:gap-x-3"
          >
            <div className="flex items-center min-h-[28px] sm:min-h-[32px] md:min-h-0">
              <span className="text-white font-bold bg-gradient-to-r from-white via-white to-neutral-300 bg-clip-text text-transparent">
                {currentText || '\u200B'}
              </span>
              <span 
                className={`inline-block w-[3.5px] h-[1.15em] bg-brand ml-2 rounded-full shadow-[0_0_8px_rgba(255,77,90,0.8)] align-middle transition-all duration-150 ${
                  isBlinking ? 'animate-cursor-blink' : 'opacity-100'
                }`} 
              />
            </div>
            <span className="hidden md:inline text-brand font-black text-sm relative top-[1px]">•</span>
            <span className="text-text-secondary font-medium text-base sm:text-lg md:text-xl block md:inline">
              Aspiring Cybersecurity Engineer
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-text-secondary text-sm md:text-base leading-relaxed mb-5 max-w-xl font-sans"
          >
            I am a Computer Science student pursuing intensive structured training in <strong className="text-white font-semibold">Cybersecurity</strong>, <strong className="text-white font-semibold">Linux Systems</strong>, <strong className="text-white font-semibold">Networking</strong>, <strong className="text-white font-semibold">Python</strong>, and <strong className="text-white font-semibold">Cloud Security Operations (SOC)</strong>. Currently pursuing my B.Sc. in Computer Science while preparing for an M.Sc. in Cybersecurity, I actively bridge the gap between computer science principles and security threat mitigations.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="bg-neutral-950/60 border border-white/5 p-4 rounded-2xl mb-6 max-w-xl text-xs text-text-secondary leading-relaxed font-sans"
          >
            <span className="font-mono text-brand font-bold uppercase tracking-wider block mb-1 text-[10px]">Career Objective //</span>
            Seeking a challenging opportunity as an L1 SOC Analyst, Blue Team Specialist, Linux Administrator, Cloud Security Trainee, or Network Security Associate to safeguard critical IT operations and contribute to enterprise cybersecurity defense.
          </motion.div>

          {/* Call to Actions */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2.5 mb-8">
            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="font-display text-[10px] font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-brand to-brand-hover px-5 py-3.5 rounded-full hover:shadow-[0_10px_30px_rgba(255,77,90,0.3)] transition-all duration-300 flex items-center space-x-1.5 group cursor-pointer"
            >
              <span>Hire Me</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onViewResume}
              className="font-display text-[10px] font-semibold uppercase tracking-wider text-text-secondary hover:text-white border border-border-subtle hover:border-brand/40 px-5 py-3.5 rounded-full bg-neutral-900/50 hover:bg-neutral-800/80 transition-all duration-300 flex items-center space-x-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-brand" />
              <span>Download Resume</span>
            </button>

            <a
              href={personalInfo.contact.github}
              target="_blank"
              rel="noreferrer"
              className="font-display text-[10px] font-semibold uppercase tracking-wider text-text-secondary hover:text-white border border-border-subtle hover:border-brand/40 px-5 py-3.5 rounded-full bg-neutral-900/50 hover:bg-neutral-800/80 transition-all duration-300 flex items-center space-x-1.5 cursor-pointer"
            >
              <Github className="w-3.5 h-3.5 text-[#B5B5B5]" />
              <span>GitHub</span>
            </a>

            <a
              href={personalInfo.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-display text-[10px] font-semibold uppercase tracking-wider text-text-secondary hover:text-white border border-border-subtle hover:border-brand/40 px-5 py-3.5 rounded-full bg-neutral-900/50 hover:bg-neutral-800/80 transition-all duration-300 flex items-center space-x-1.5 cursor-pointer"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#0077B5]" />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="font-display text-[10px] font-semibold uppercase tracking-wider text-text-secondary hover:text-white border border-border-subtle hover:border-brand/40 px-5 py-3.5 rounded-full bg-neutral-900/50 hover:bg-neutral-800/80 transition-all duration-300 flex items-center space-x-1.5 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-brand" />
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Social Icons */}
          <motion.div variants={itemVariants} className="flex items-center space-x-5">
            <span className="font-mono text-xs text-text-muted tracking-widest uppercase mr-2">CONNECT //</span>
            {socialLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  if (link.label === 'Email') {
                    triggerToast("Launching Mail Client", `Directing you to send an email to ${personalInfo.contact.email} with professional opportunity & meeting template!`, "info", "mail");
                  } else if (link.label === 'WhatsApp') {
                    triggerToast("Opening WhatsApp", "Initializing chat session with Safwan... Get ready to connect on WhatsApp!", "success", "whatsapp");
                  }
                }}
                className="w-10 h-10 rounded-full border border-border-subtle flex items-center justify-center text-text-secondary hover:text-white hover:bg-brand/10 hover:border-brand/30 transition-all duration-300 cursor-pointer"
                title={link.label}
              >
                {link.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side: Animated Visual Graphics & Workspace */}
        <motion.div
          className="lg:col-span-5 relative"
          initial={{ opacity: 0, scale: 0.95, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 55, damping: 20, mass: 1.2 }}
        >
          {/* Decorative Back Glowing Circle */}
          <div className="absolute inset-0 bg-brand/10 rounded-full blur-3xl transform -translate-x-4 translate-y-4 pointer-events-none" />

          {/* Main Workspace Card */}
          <div className="relative glass-card rounded-3xl overflow-hidden shadow-2xl border border-border-subtle group">
            {/* Image Header with browser-like controls */}
            <div className="bg-neutral-950/80 px-4 py-3 border-b border-border-subtle flex items-center justify-between">
              <div className="flex space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="font-mono text-[10px] text-text-muted tracking-widest uppercase flex items-center space-x-1">
                <Terminal className="w-3 h-3 text-brand" />
                <span>workspace_visual.jpeg</span>
              </div>
            </div>

            {/* Premium Hero Image */}
            <div className="aspect-square w-full relative overflow-hidden bg-neutral-900">
              <img
                src="https://i.ibb.co/jPMKpL6q/IMG-20260712-195526-jpg.jpg"
                alt="Mohammed Safwan Shaukat Ainarkar"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-60" />
              
              {/* Overlay Badges */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div className="flex flex-col space-y-2">
                  <div className="bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-border-subtle flex items-center space-x-1.5">
                    <Network className="w-3.5 h-3.5 text-brand" />
                    <span className="font-mono text-[10px] text-white tracking-wider">CCNA // Network Lab</span>
                  </div>
                  <div className="bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-border-subtle flex items-center space-x-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
                    <span className="font-mono text-[10px] text-white tracking-wider">RHCSA // Security Secured</span>
                  </div>
                </div>

                <div className="bg-brand text-white p-2 rounded-lg hover:rotate-12 transition-transform duration-300">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Dynamic Console Typing Simulation Block below image */}
            <div className="bg-[#0b0b0b] p-4 border-t border-border-subtle">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                <span className="font-mono text-[11px] text-brand uppercase tracking-wider font-semibold">Live Simulation Terminal</span>
              </div>
              <div className="bg-black/60 rounded-lg p-3 border border-white/5 font-mono text-[10px] sm:text-xs text-text-secondary min-h-[84px] flex flex-col justify-end">
                {terminalLineIndex > 0 && (
                  <div className="text-text-muted mb-1">{terminalLines[terminalLineIndex - 1]}</div>
                )}
                <div className="flex items-center">
                  <span className="text-white mr-1.5">&gt;</span>
                  <span className="text-white">{terminalText}</span>
                  <span className="w-1.5 h-4 bg-brand ml-0.5 animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Isometric Decorative Cloud Graphics floating nearby */}
          <div className="absolute -bottom-6 -left-6 bg-neutral-900 border border-border-subtle p-4 rounded-2xl shadow-xl flex items-center space-x-3 max-w-[200px] hover:-translate-y-1 transition-transform duration-300">
            <div className="w-10 h-10 bg-brand/10 text-brand rounded-xl flex items-center justify-center font-bold font-mono text-sm">
              AWS
            </div>
            <div>
              <h5 className="font-display font-bold text-xs text-white">Cloud Infrastructure</h5>
              <p className="font-mono text-[9px] text-text-muted uppercase">Ready to Deploy</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
