import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectScreenshot } from '../types/portfolio';
import { SOC_EASE } from './MotionPrimitives';

interface ScreenshotLightboxProps {
  screenshots: ProjectScreenshot[];
  currentIndex: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const ScreenshotLightbox: React.FC<ScreenshotLightboxProps> = ({
  screenshots,
  currentIndex,
  onClose,
  onSelectIndex,
}) => {
  const active = screenshots[currentIndex];
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && screenshots.length > 1) {
        onSelectIndex((currentIndex - 1 + screenshots.length) % screenshots.length);
      } else if (e.key === 'ArrowRight' && screenshots.length > 1) {
        onSelectIndex((currentIndex + 1) % screenshots.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, onClose, onSelectIndex, screenshots.length]);

  if (!active) return null;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: SOC_EASE }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080D18]/92 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Project screenshot preview"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.22, ease: SOC_EASE }}
        className="relative w-full max-w-5xl rounded-2xl border border-[#24334D] bg-[#0D1628] p-4 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#24334D]">
          <div>
            <p className="text-sm font-semibold text-[#F8FAFC]">{active.caption}</p>
            <p className="font-mono text-xs text-[#94A3B8]">
              Image {currentIndex + 1} of {screenshots.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot viewer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#24334D] bg-[#111D32] text-[#F8FAFC] hover:border-[#22D3EE] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-4 flex items-center justify-center overflow-hidden rounded-xl border border-[#24334D] bg-[#080D18]">
          <img
            src={active.src}
            alt={active.alt}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto object-contain"
          />
        </div>

        {screenshots.length > 1 && (
          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() =>
                onSelectIndex((currentIndex - 1 + screenshots.length) % screenshots.length)
              }
              className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#111D32] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#22D3EE]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((currentIndex + 1) % screenshots.length)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#111D32] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#22D3EE]"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
