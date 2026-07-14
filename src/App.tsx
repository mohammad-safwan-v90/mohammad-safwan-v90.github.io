import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import LearningJourney from './components/LearningJourney';
import Projects from './components/Projects';
import GithubProfile from './components/GithubProfile';
import Certifications from './components/Certifications';
import InteractiveTerminal from './components/InteractiveTerminal';
import WhyHireMe from './components/WhyHireMe';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import ToastContainer from './components/ToastContainer';
import { ToastItem } from './types';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isDesktop, setIsDesktop] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const triggerToast = (
    title: string,
    message: string,
    type: 'success' | 'info' | 'warning',
    iconType?: 'mail' | 'whatsapp' | 'phone' | 'success'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    const newToast: ToastItem = { id, title, message, type, iconType };
    setToasts((prev) => [...prev, newToast]);
    
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };


  // Track cursor coordinates for Awwwards-style premium background follow glow
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth > 768) {
        setMousePos({ x: e.clientX, y: e.clientY });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-bg-primary text-white font-sans antialiased overflow-x-hidden selection:bg-brand selection:text-white">
      
      {/* Desktop Mouse Glowing Tracker Orb */}
      {isDesktop && (
        <div
          className="fixed pointer-events-none z-30 w-96 h-96 rounded-full bg-brand/5 blur-[120px] transition-transform duration-100 ease-out -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
          }}
        />
      )}

      {/* Global subtle structural background grids */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Primary Scroll Sections */}
      <Navbar />
      
      <main className="relative z-10">
        <Hero onViewResume={() => setIsResumeOpen(true)} triggerToast={triggerToast} />
        <About />
        <Education />
        <Skills />
        <LearningJourney />
        <Projects />
        <GithubProfile />
        <Certifications />
        <WhyHireMe />
        <InteractiveTerminal />
        <Contact triggerToast={triggerToast} onViewResume={() => setIsResumeOpen(true)} />
      </main>

      <Footer triggerToast={triggerToast} />

      {/* Interactive CV Resume Overlay Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* Premium Toast Notification System */}
      <ToastContainer toasts={toasts} onRemove={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))} />
    </div>
  );
}
