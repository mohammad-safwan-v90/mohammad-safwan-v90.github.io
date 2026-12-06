import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingContactMenu } from './components/FloatingContactMenu';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LabsSection } from './components/LabsSection';
import { Navbar } from './components/Navbar';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { PrintableProfileSummary } from './components/PrintableProfileSummary';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ScreenshotLightbox } from './components/ScreenshotLightbox';
import { SkillsSection } from './components/SkillsSection';
import { siteContent } from './content/siteContent';
import { openPrintableProfileSummaryWindow } from './utils/printableSummaryWindow';
import {
  ProjectItem,
  ProjectScreenshot,
  SectionId,
} from './types/portfolio';

const VALID_SECTIONS: SectionId[] = Array.from(
  new Set<SectionId>([
    ...siteContent.navigation.map((n) => n.id),
    'certifications',
  ])
);

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeModalState, setResumeModalState] = useState<{
    open: boolean;
    reason: 'options' | 'pending' | 'unavailable';
  }>({ open: false, reason: 'options' });
  const [lightboxState, setLightboxState] = useState<{
    screenshots: ProjectScreenshot[];
    index: number;
  } | null>(null);
  const [notFoundHash, setNotFoundHash] = useState<string | null>(null);
  const [printPopupBlocked, setPrintPopupBlocked] = useState(false);

  const scrollToSection = useCallback((sectionId: SectionId) => {
    setNotFoundHash(null);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `#${sectionId}`);
      setActiveSection(sectionId);
    }
  }, []);

  const handleOpenProjectById = useCallback((projectId: string) => {
    const found = siteContent.projects.find((p) => p.id === projectId);
    if (found) {
      setNotFoundHash(null);
      setSelectedProject(found);
    }
  }, []);

  // Open Resume options or trigger direct download without cross-origin HEAD requests
  const handleTriggerResume = useCallback(() => {
    const { resume } = siteContent;
    if (
      !resume.enabled ||
      (!resume.viewUrl && !resume.downloadUrl && !resume.printUrl)
    ) {
      setResumeModalState({ open: true, reason: 'pending' });
      return;
    }

    setResumeModalState({ open: true, reason: 'options' });
  }, []);

  const handlePrintProfileSummary = useCallback(() => {
    setPrintPopupBlocked(false);
    const { opened } = openPrintableProfileSummaryWindow();
    if (!opened) {
      setPrintPopupBlocked(true);
      return;
    }

    setResumeModalState({ open: false, reason: 'options' });
    setCommandOpen(false);
    setSelectedProject(null);
    setLightboxState(null);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Active section detection via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            if (VALID_SECTIONS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    VALID_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [notFoundHash]);

  // Handle direct hash URLs and 404/not-found fallback on invalid paths or hashes
  useEffect(() => {
    const evaluateLocation = () => {
      const pathname = window.location.pathname;
      const hash = window.location.hash.replace(/^#/, '');

      if (hash.startsWith('project/')) {
        const projectId = hash.replace('project/', '');
        const match = siteContent.projects.find((p) => p.id === projectId);
        if (match) {
          setNotFoundHash(null);
          setSelectedProject(match);
          return;
        }
        setNotFoundHash(`#${hash}`);
        return;
      }

      if (hash && !VALID_SECTIONS.includes(hash as SectionId)) {
        setNotFoundHash(`#${hash}`);
        return;
      }

      // Check for unexpected subpaths when not served from base root
      if (pathname && pathname !== '/' && !pathname.endsWith('/index.html')) {
        const base = import.meta.env.BASE_URL || '/';
        if (pathname !== base && pathname !== `${base}index.html`) {
          setNotFoundHash(pathname);
          return;
        }
      }

      setNotFoundHash(null);
    };

    evaluateLocation();
    window.addEventListener('hashchange', evaluateLocation);
    return () => window.removeEventListener('hashchange', evaluateLocation);
  }, []);

  // Lock body scroll when modal or lightbox is open
  useEffect(() => {
    const hasOverlay =
      Boolean(selectedProject) ||
      commandOpen ||
      resumeModalState.open ||
      Boolean(lightboxState);
    document.body.style.overflow = hasOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [commandOpen, lightboxState, resumeModalState.open, selectedProject]);

  if (notFoundHash) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="no-print min-h-screen bg-[#080D18] text-[#F8FAFC] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-[#24334D] bg-[#0D1628] p-8 text-center space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#F59E0B]/40 bg-[#111D32]">
              <AlertCircle className="h-6 w-6 text-[#F59E0B]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs text-[#22D3EE]">404 · Route Not Found</p>
              <h1 className="mt-2 text-2xl font-bold text-[#F8FAFC]">
                Destination Not Available
              </h1>
              <p className="mt-2 text-sm text-[#94A3B8]">
                The requested location (<code className="text-[#F8FAFC]">{notFoundHash}</code>) does not match a section or project in this portfolio.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setNotFoundHash(null);
                window.history.replaceState(null, '', `${import.meta.env.BASE_URL}#home`);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Portfolio Home</span>
            </button>
          </div>
        </div>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="no-print min-h-screen bg-[#080D18] text-[#F8FAFC] overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onNavigate={scrollToSection}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onTriggerResume={handleTriggerResume}
        />

        <main id="main-content">
          <HeroSection
            onNavigate={scrollToSection}
            onTriggerResume={handleTriggerResume}
          />
          <AboutSection
            onPrintProfileSummary={handlePrintProfileSummary}
            printPopupBlocked={printPopupBlocked}
            onDismissPrintNotice={() => setPrintPopupBlocked(false)}
          />
          <ProjectsSection
            selectedProjectId={selectedProject?.id ?? null}
            onSelectProject={setSelectedProject}
            onOpenLightbox={(screenshots, index) =>
              setLightboxState({ screenshots, index })
            }
          />
          <SkillsSection />
          <ExperienceSection onOpenProjectById={handleOpenProjectById} />
          <LabsSection />
          <CertificationsSection
            onOpenLightbox={(screenshots, index) =>
              setLightboxState({ screenshots, index })
            }
          />
          <EducationSection />
          <ContactSection
            onTriggerResume={handleTriggerResume}
            onPrintProfileSummary={handlePrintProfileSummary}
            printPopupBlocked={printPopupBlocked}
            onDismissPrintNotice={() => setPrintPopupBlocked(false)}
          />
        </main>

        <Footer onNavigate={scrollToSection} />

        <AnimatePresence>
          {selectedProject && (
            <ProjectCaseStudyModal
              key={selectedProject.id}
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
              onOpenLightbox={(screenshots, index) =>
                setLightboxState({ screenshots, index })
              }
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {lightboxState && (
            <ScreenshotLightbox
              key="screenshot-lightbox"
              screenshots={lightboxState.screenshots}
              currentIndex={lightboxState.index}
              onClose={() => setLightboxState(null)}
              onSelectIndex={(index) =>
                setLightboxState((prev) => (prev ? { ...prev, index } : null))
              }
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {commandOpen && (
            <CommandPalette
              key="command-palette"
              open={commandOpen}
              onClose={() => setCommandOpen(false)}
              onNavigate={scrollToSection}
              onOpenProject={handleOpenProjectById}
              onTriggerResume={handleTriggerResume}
              onPrintProfileSummary={handlePrintProfileSummary}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {resumeModalState.open && (
            <ResumeModal
              key="resume-modal"
              open={resumeModalState.open}
              reason={resumeModalState.reason}
              onClose={() => setResumeModalState({ open: false, reason: 'options' })}
              onPrintProfileSummary={handlePrintProfileSummary}
              printPopupBlocked={printPopupBlocked}
              onDismissPrintNotice={() => setPrintPopupBlocked(false)}
            />
          )}
        </AnimatePresence>

        <FloatingContactMenu />
      </div>

      <PrintableProfileSummary />
    </MotionConfig>
  );
}
