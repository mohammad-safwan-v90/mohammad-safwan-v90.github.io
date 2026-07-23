import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, ShieldCheck, ChevronRight, CornerDownLeft } from 'lucide-react';
import { personalInfo } from '../data';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
}

export default function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: 'MOHAMMAD_SAFWAN_CORE SECURE OS [Version 1.0.4]', type: 'system' },
    { text: 'Initial handshake: COMPLETED // Connection: SECURE', type: 'system' },
    { text: 'Type "help" to list available mainframe operations.', type: 'output' },
  ]);
  const [commandIndex, setCommandIndex] = useState(-1);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of terminal
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  // Focus input field on terminal widget click
  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    // Save to command log history
    const updatedHistory = [...commandHistory, input];
    setCommandHistory(updatedHistory);
    setCommandIndex(updatedHistory.length);

    // Append user input line
    const newLines: TerminalLine[] = [{ text: `safwan@cybersec_terminal:~# ${input}`, type: 'input' }];

    switch (cmd) {
      case 'help':
        newLines.push(
          { text: 'Available commands:', type: 'output' },
          { text: '  whoami         - Print active cyber profile card', type: 'output' },
          { text: '  skills         - Query standard proficiency categories', type: 'output' },
          { text: '  projects       - Audit open-source sandbox directories', type: 'output' },
          { text: '  certifications - Display verified milestone certificates', type: 'output' },
          { text: '  resume         - Open resume in a new tab secure stream', type: 'output' },
          { text: '  contact        - Display secure communications channels', type: 'output' },
          { text: '  clear          - Clear local mainframe terminal buffer', type: 'output' },
          { text: '  help           - Display this helper command utility', type: 'output' },
          { text: '', type: 'output' },
          { text: 'One hidden command exists.', type: 'system' }
        );
        break;
      case 'whoami':
        newLines.push(
          { text: 'Mohammad Safwan Ainarkar', type: 'success' },
          { text: 'Aspiring Cybersecurity Engineer', type: 'output' },
          { text: '', type: 'output' },
          { text: 'Linux • Networking • Python • Cloud • Security', type: 'success' },
          { text: '', type: 'output' },
          { text: 'Target:', type: 'system' },
          { text: 'Security Operations Center (SOC) Analyst', type: 'output' },
          { text: '', type: 'output' },
          { text: 'Status:', type: 'system' },
          { text: '🟢 Available for Paid Internship | Entry-Level Cybersecurity Roles', type: 'output' },
          { text: '', type: 'output' },
          { text: 'Hint:', type: 'system' },
          { text: 'Curiosity is rewarded.', type: 'output' }
        );
        break;
      case 'decode':
        newLines.push(
          { text: 'Analyzing status indicator...', type: 'output' },
          { text: '', type: 'output' },
          { text: 'Signal detected...', type: 'output' },
          { text: '', type: 'output' },
          { text: 'Decoding hidden transmission...', type: 'output' },
          { text: '', type: 'output' },
          { text: '... --- -.-.', type: 'success' },
          { text: '', type: 'output' },
          { text: 'Result:', type: 'system' },
          { text: 'SOC', type: 'success' },
          { text: '', type: 'output' },
          { text: 'Security Operations Center', type: 'output' },
          { text: '', type: 'output' },
          { text: 'Transmission Complete.', type: 'system' },
          { text: '', type: 'output' },
          { text: 'Keep learning.', type: 'output' }
        );
        break;
      case 'skills':
        newLines.push(
          { text: 'PROFICIENCY CATEGORIES:', type: 'success' },
          { text: '  Networking     - Routing/Switching, VLANs, OSPF, DHCP Services', type: 'output' },
          { text: '  Cybersecurity  - Wireshark Forensics, SOC Triage, Defense Implementations', type: 'output' },
          { text: '  Programming    - Java, Python, Bash Scripting, Automation Playbooks', type: 'output' },
          { text: '  Cloud          - AWS VPC Architectures, IAM Security, Secure Routing', type: 'output' },
          { text: '  Tools          - Linux Administration, Git, VSCode Sandbox Environments', type: 'output' }
        );
        break;
      case 'projects':
        newLines.push(
          { text: 'ACTIVE SANDBOX DIRECTORIES:', type: 'success' },
          { text: '  1. Secure Bank Management System (Java & Encryption)', type: 'output' },
          { text: '     - Encapsulated transaction logic with full audit trace logs.', type: 'output' },
          { text: '  2. Ink Never Rests (Godot & GDScript Psychological Thriller)', type: 'output' },
          { text: '     - Optimized spatial triggers & audio event listeners.', type: 'output' }
        );
        break;
      case 'certifications':
        newLines.push(
          { text: 'VERIFIED MILESTONE CREDENTIALS (IN PROGRESS):', type: 'success' },
          { text: '  - CCNA Routing & Switching (Exam milestone: Sept 2026)', type: 'output' },
          { text: '  - Red Hat System Administrator (RHCSA) (Exam milestone: Oct 2026)', type: 'output' }
        );
        break;
      case 'resume':
        newLines.push(
          { text: 'Establishing secure file stream connection...', type: 'success' },
          { text: 'Opening Safwan_Resume.pdf in a secure external browser frame...', type: 'output' }
        );
        setTimeout(() => {
          window.open('https://drive.google.com/file/d/1JP15ubKgGyblQBnMZ9sHZBgaNgoR8ZEb/view?usp=sharing', '_blank');
        }, 800);
        break;
      case 'contact':
        newLines.push(
          { text: 'SECURE COMMUNICATIONS CHANNELS:', type: 'success' },
          { text: `  - Email: ${personalInfo.contact.email}`, type: 'output' },
          { text: `  - Phone/WhatsApp: ${personalInfo.contact.phone}`, type: 'output' },
          { text: `  - GitHub: ${personalInfo.contact.github.split('/').pop()}`, type: 'output' },
          { text: `  - LinkedIn: ${personalInfo.name}`, type: 'output' }
        );
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      default:
        newLines.push(
          { text: `ERROR: Command "${cmd}" not recognized by mainframe core system.`, type: 'error' },
          { text: 'Type "help" to view list of valid cyber commands.', type: 'output' }
        );
        break;
    }

    setHistory((prev) => [...prev, ...newLines]);
    setInput('');
  };

  // Keyboard navigation for command logs history
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIdx = commandIndex - 1;
      if (nextIdx >= 0) {
        setCommandIndex(nextIdx);
        setInput(commandHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = commandIndex + 1;
      if (nextIdx < commandHistory.length) {
        setCommandIndex(nextIdx);
        setInput(commandHistory[nextIdx]);
      } else {
        setCommandIndex(commandHistory.length);
        setInput('');
      }
    }
  };

  return (
    <section id="terminal-widget" className="py-24 bg-bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Widget Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
          <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">TERMINAL DECK //</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Interactive Cyber Terminal
          </h2>
          <p className="text-text-secondary text-xs sm:text-sm mt-2">
            A terminal emulator widget for recruiters who prefer direct keyboard queries of coordinates, projects, and skills.
          </p>
          <div className="h-[2px] w-12 bg-brand mx-auto mt-4" />
        </div>

        {/* Console Box */}
        <div 
          onClick={focusInput}
          className="max-w-3xl mx-auto bg-neutral-950 rounded-2xl border-2 border-border-subtle shadow-2xl overflow-hidden cursor-text group hover:border-brand/35 transition-all duration-300"
        >
          {/* Top terminal tab bar */}
          <div className="bg-neutral-900 px-4 py-3 border-b border-border-subtle flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TerminalIcon className="w-4 h-4 text-brand animate-pulse" />
              <span className="font-mono text-xs text-text-secondary font-bold">safwan@mainframe:~ (bash)</span>
            </div>
            {/* Window control dot buttons */}
            <div className="flex space-x-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
            </div>
          </div>

          {/* Interactive display output stream */}
          <div 
            ref={terminalRef}
            className="p-6 h-[320px] overflow-y-auto font-mono text-xs leading-relaxed space-y-2.5 scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent"
          >
            {history.map((line, idx) => (
              <div 
                key={idx} 
                className={`
                  ${line.type === 'input' ? 'text-white font-bold' : ''}
                  ${line.type === 'output' ? 'text-text-secondary' : ''}
                  ${line.type === 'error' ? 'text-red-400 font-semibold' : ''}
                  ${line.type === 'success' ? 'text-brand font-bold shadow-brand/10' : ''}
                  ${line.type === 'system' ? 'text-text-muted italic' : ''}
                `}
              >
                {line.text}
              </div>
            ))}
          </div>

          {/* User console command input line */}
          <form 
            onSubmit={handleCommandSubmit}
            className="flex items-center bg-neutral-900 border-t border-border-subtle px-4 py-3"
          >
            <ChevronRight className="w-4 h-4 text-brand shrink-0 mr-1.5" />
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder='Type terminal commands (e.g. "help", "whoami", "skills", "resume")'
              className="w-full bg-transparent text-white font-mono text-xs focus:outline-none placeholder-text-muted/60"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
            {/* Action Return icon key */}
            <button
              type="submit"
              className="p-1 bg-neutral-950 border border-white/5 rounded text-text-muted hover:text-white transition-colors"
              title="Execute Command"
            >
              <CornerDownLeft className="w-3 h-3" />
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}
