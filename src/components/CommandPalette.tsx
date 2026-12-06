import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Download,
  ExternalLink,
  FolderGit2,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { SectionId } from '../types/portfolio';
import { SOC_EASE } from './MotionPrimitives';

interface CommandAction {
  id: string;
  label: string;
  category: string;
  keywords: string;
  icon: 'nav' | 'project' | 'external' | 'resume' | 'print';
  perform: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: SectionId) => void;
  onOpenProject: (projectId: string) => void;
  onTriggerResume: () => void;
  onPrintProfileSummary: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onNavigate,
  onOpenProject,
  onTriggerResume,
  onPrintProfileSummary,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const actions: CommandAction[] = useMemo(() => {
    const navActions: CommandAction[] = [
      {
        id: 'go-home',
        label: 'Go to Home',
        category: 'Navigation',
        keywords: 'home hero top overview',
        icon: 'nav',
        perform: () => onNavigate('home'),
      },
      {
        id: 'go-about',
        label: 'Go to About Me',
        category: 'Navigation',
        keywords: 'about bio objective',
        icon: 'nav',
        perform: () => onNavigate('about'),
      },
      {
        id: 'go-projects',
        label: 'View Projects',
        category: 'Navigation',
        keywords: 'projects portfolio rdrs nexora',
        icon: 'nav',
        perform: () => onNavigate('projects'),
      },
      {
        id: 'view-rdrs',
        label: 'View RDRS Case Study',
        category: 'Projects',
        keywords: 'rdrs ransomware python watchdog sha256 entropy',
        icon: 'project',
        perform: () => onOpenProject('rdrs'),
      },
      {
        id: 'view-nexora',
        label: 'View Nexora Systems Case Study',
        category: 'Projects',
        keywords: 'nexora active directory kerberoasting acl red team lab',
        icon: 'project',
        perform: () => onOpenProject('nexora-systems'),
      },
      {
        id: 'go-skills',
        label: 'View Technical Skills',
        category: 'Navigation',
        keywords: 'skills python linux networking wireshark nmap',
        icon: 'nav',
        perform: () => onNavigate('skills'),
      },
      {
        id: 'go-experience',
        label: 'View Experience & Training',
        category: 'Navigation',
        keywords: 'experience internmo webasha internship',
        icon: 'nav',
        perform: () => onNavigate('experience'),
      },
      {
        id: 'go-labs',
        label: 'View Security Labs & Write-Ups',
        category: 'Navigation',
        keywords: 'labs writeups soc logs investigation',
        icon: 'nav',
        perform: () => onNavigate('labs'),
      },
      {
        id: 'go-certifications',
        label: 'View Certifications & Training',
        category: 'Navigation',
        keywords: 'certifications certificates training iit bombay kotlin exceler git webasha',
        icon: 'nav',
        perform: () => onNavigate('certifications'),
      },
      {
        id: 'go-education',
        label: 'View Education & GitHub Showcase',
        category: 'Navigation',
        keywords: 'education bsc mumbai university github repositories',
        icon: 'nav',
        perform: () => onNavigate('education'),
      },
      {
        id: 'view-resume',
        label: 'View Resume (New Tab)',
        category: 'Actions',
        keywords: 'resume cv pdf view open',
        icon: 'external',
        perform: () => {
          if (siteContent.resume.enabled && siteContent.resume.viewUrl) {
            window.open(
              siteContent.resume.viewUrl,
              '_blank',
              'noopener,noreferrer'
            );
          } else {
            onTriggerResume();
          }
        },
      },
      {
        id: 'download-resume',
        label: 'Download Resume',
        category: 'Actions',
        keywords: 'resume cv pdf download',
        icon: 'resume',
        perform: () => {
          if (siteContent.resume.enabled && siteContent.resume.downloadUrl) {
            window.open(
              siteContent.resume.downloadUrl,
              '_blank',
              'noopener,noreferrer'
            );
          } else {
            onTriggerResume();
          }
        },
      },
      {
        id: 'print-resume',
        label: 'Print Resume (PDF Viewer)',
        category: 'Actions',
        keywords: 'resume cv pdf print printer viewer',
        icon: 'print',
        perform: () => {
          if (siteContent.resume.enabled && siteContent.resume.printUrl) {
            window.open(
              siteContent.resume.printUrl,
              '_blank',
              'noopener,noreferrer'
            );
          } else {
            onTriggerResume();
          }
        },
      },
      {
        id: 'print-profile-summary',
        label: 'Print My Profile Summary (A4)',
        category: 'Actions',
        keywords: 'print summary profile a4 pdf save overview',
        icon: 'print',
        perform: () => onPrintProfileSummary(),
      },
      {
        id: 'go-contact',
        label: 'Contact Me',
        category: 'Navigation',
        keywords: 'contact email whatsapp phone linkedin relocation',
        icon: 'nav',
        perform: () => onNavigate('contact'),
      },
      {
        id: 'open-github',
        label: 'Open GitHub Profile',
        category: 'External',
        keywords: 'github code repositories',
        icon: 'external',
        perform: () => {
          window.open(
            siteContent.personal.githubUrl,
            '_blank',
            'noopener,noreferrer'
          );
        },
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn Profile',
        category: 'External',
        keywords: 'linkedin profile network',
        icon: 'external',
        perform: () => {
          window.open(
            siteContent.personal.linkedinUrl,
            '_blank',
            'noopener,noreferrer'
          );
        },
      },
    ];
    return navActions;
  }, [onNavigate, onOpenProject, onPrintProfileSummary, onTriggerResume]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.keywords.includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].perform();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  const renderIcon = (icon: CommandAction['icon']) => {
    switch (icon) {
      case 'project':
        return <FolderGit2 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />;
      case 'resume':
        return <Download className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />;
      case 'print':
        return <Printer className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />;
      case 'external':
        return <ExternalLink className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />;
      default:
        return <ArrowRight className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />;
    }
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: SOC_EASE }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#080D18]/80 px-4 pt-20 sm:pt-28 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
        transition={{ duration: 0.2, ease: SOC_EASE }}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#24334D] bg-[#0D1628] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#24334D] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a destination or project (e.g., RDRS, Nexora, Labs, Resume)..."
            aria-label="Search navigation commands"
            className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md border border-[#24334D] p-1 text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul
          role="listbox"
          aria-label="Available navigation commands"
          className="max-h-80 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-[#94A3B8]">
              No matching navigation commands found.
            </li>
          ) : (
            filtered.map((action, index) => {
              const selected = index === activeIndex;
              return (
                <li key={action.id} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => {
                      action.perform();
                      onClose();
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                      selected
                        ? 'bg-[#111D32] text-[#F8FAFC]'
                        : 'text-[#CBD5E1] hover:bg-[#111D32]/60'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {renderIcon(action.icon)}
                      <span className="font-medium">{action.label}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      {action.category}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[#24334D] bg-[#080D18] px-4 py-2.5 text-[11px] font-mono text-[#94A3B8]">
          <span>Deterministic site navigation</span>
          <span>↑↓ Navigate · Enter Select · Esc Close</span>
        </div>
      </motion.div>
    </motion.div>
  );
};
