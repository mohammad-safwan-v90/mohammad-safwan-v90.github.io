import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Mail,
  MessageCircle,
  Printer,
  X,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import {
  getGmailComposeUrl,
  getMailtoUrl,
  getWhatsAppUrl,
} from '../utils/contactLinks';
import { SOC_EASE } from './MotionPrimitives';
import { PrintFrameNotice } from './PrintFrameNotice';

interface ResumeModalProps {
  open: boolean;
  reason: 'options' | 'pending' | 'unavailable';
  onClose: () => void;
  onPrintProfileSummary: () => void;
  printPopupBlocked: boolean;
  onDismissPrintNotice: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  open,
  reason,
  onClose,
  onPrintProfileSummary,
  printPopupBlocked,
  onDismissPrintNotice,
}) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const { resume } = siteContent;
  const hasUrls =
    resume.enabled &&
    Boolean(resume.viewUrl || resume.downloadUrl || resume.printUrl);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: SOC_EASE }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080D18]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.22, ease: SOC_EASE }}
        className="w-full max-w-lg rounded-2xl border border-[#24334D] bg-[#0D1628] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#24334D] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/40 bg-[#111D32]">
              <FileText className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
            </span>
            <div>
              <h3
                id="resume-modal-title"
                className="text-lg font-semibold text-[#F8FAFC]"
              >
                {resume.pendingTitle}
              </h3>
              <p className="font-mono text-xs text-[#94A3B8]">
                {reason === 'unavailable'
                  ? 'Link fallback options'
                  : 'Curriculum Vitae · PDF'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#24334D] bg-[#111D32] text-[#F8FAFC] hover:border-[#22D3EE]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed">
          {reason === 'unavailable' || !hasUrls
            ? resume.unavailableMessage
            : resume.pendingMessage}
        </p>

        {hasUrls && (
          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              {resume.viewUrl && (
                <a
                  href={resume.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Resume</span>
                </a>
              )}

              {resume.downloadUrl && (
                <a
                  href={resume.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#111D32] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              )}

              {resume.printUrl && (
                <a
                  href={resume.printUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  title={resume.printInstruction}
                  aria-label="Print Resume in Google Drive PDF viewer (opens in new tab)"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#22D3EE]/50 bg-[#080D18] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] hover:bg-[#162540] transition-colors whitespace-nowrap shrink-0"
                >
                  <Printer className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                  <span>Print Resume</span>
                </a>
              )}
            </div>

            {resume.printUrl && (
              <p className="flex items-center gap-2 text-xs text-[#94A3B8]">
                <Printer className="h-3.5 w-3.5 text-[#22D3EE] shrink-0" aria-hidden="true" />
                <span>{resume.printInstruction}</span>
              </p>
            )}
          </div>
        )}

        <div className="mt-5 rounded-xl border border-[#3B82F6]/35 bg-[#080D18] p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#F8FAFC]">
                Concise Overview (Not the Original Resume PDF)
              </p>
              <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                Print a clean A4 summary or save as PDF directly from your browser.
              </p>
            </div>
            <button
              type="button"
              onClick={onPrintProfileSummary}
              aria-label="Print My Profile Summary or save as PDF using browser print dialog"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#3B82F6]/60 bg-[#111D32] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
            >
              <FileCheck2 className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>Print My Profile Summary</span>
            </button>
          </div>
          <PrintFrameNotice
            visible={printPopupBlocked}
            onRetry={onPrintProfileSummary}
            onDismiss={onDismissPrintNotice}
          />
        </div>

        <div className="mt-6 rounded-xl border border-[#24334D] bg-[#111D32] p-4">
          <div className="flex items-start gap-2.5 text-xs text-[#94A3B8]">
            <AlertTriangle
              className="h-4 w-4 text-[#F59E0B] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div className="space-y-2.5">
              <p>{resume.unavailableMessage}</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={getGmailComposeUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#24334D] bg-[#080D18] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#22D3EE]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                  <span>Request via Gmail</span>
                </a>
                <a
                  href={getMailtoUrl()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#24334D] bg-[#080D18] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#22D3EE]"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  <span>Default Email App</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#24334D] bg-[#080D18] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#22C55E]"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 text-[#22C55E]"
                    aria-hidden="true"
                  />
                  <span>Request on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
