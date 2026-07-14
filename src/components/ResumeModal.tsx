import { motion, AnimatePresence } from 'motion/react';
import { X, Download, FileText, ExternalLink, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [isLoading, setIsLoading] = useState(true);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setIsLoading(true); // Reset loading state when opened
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const resumeDriveUrl = 'https://drive.google.com/file/d/1JP15ubKgGyblQBnMZ9sHZBgaNgoR8ZEb/view?usp=sharing';
  const resumeDownloadUrl = 'https://drive.google.com/uc?export=download&id=1JP15ubKgGyblQBnMZ9sHZBgaNgoR8ZEb';

  const handleDownloadDirect = () => {
    // Open direct download link in a new tab
    window.open(resumeDownloadUrl, '_blank');
  };

  const handleOpenInDrive = () => {
    window.open(resumeDriveUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 overflow-y-auto bg-black/85 backdrop-blur-md"
        >
          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#0d0d0d] border border-white/10 w-full max-w-5xl rounded-none sm:rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col max-h-[100vh] sm:max-h-[90vh] overflow-hidden"
          >
            {/* Ambient Red Glow in background */}
            <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-brand/5 blur-[120px] pointer-events-none" />

            {/* Header / Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-neutral-950/80 backdrop-blur px-6 py-4 border-b border-white/5 shrink-0 relative z-10">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-brand/10 text-brand rounded-xl border border-brand/20">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-display font-bold text-white text-base">Safwan's Professional Resume</h3>
                    <span className="hidden sm:inline-flex items-center space-x-1 bg-brand/10 border border-brand/20 px-2 py-0.5 rounded text-[10px] text-brand font-mono uppercase font-bold tracking-wider">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>Official</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-text-muted font-mono uppercase tracking-wider">Format: PDF (Google Drive Hosted)</p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownloadDirect}
                  className="px-4 py-2 bg-gradient-to-r from-brand to-brand-hover text-white rounded-lg text-xs font-semibold font-display tracking-wider uppercase transition-all flex items-center space-x-1.5 cursor-pointer shadow-lg hover:shadow-brand/20"
                  title="Download Resume PDF directly to your device"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>

                <button
                  onClick={handleOpenInDrive}
                  className="hidden sm:flex px-4 py-2 bg-neutral-900 border border-white/5 hover:border-white/20 text-white rounded-lg text-xs font-semibold font-display tracking-wider uppercase transition-all items-center space-x-1.5 cursor-pointer hover:bg-neutral-800"
                  title="Open resume in Google Drive to print, share or view full size"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-text-secondary" />
                  <span>Open in Drive</span>
                </button>

                <button
                  onClick={onClose}
                  className="p-2 bg-neutral-900 hover:bg-neutral-800 text-text-secondary hover:text-white rounded-lg transition-all border border-white/5 cursor-pointer ml-1"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume PDF Display Frame */}
            <div className="relative flex-1 bg-neutral-950/40 p-4 sm:p-6 overflow-hidden flex flex-col justify-center items-center min-h-[500px]">
              
              {/* Spinner/Skeleton while loading */}
              {isLoading && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-neutral-950/90 gap-4">
                  <div className="relative flex items-center justify-center">
                    <div className="w-12 h-12 border-2 border-brand/20 border-t-brand rounded-full animate-spin" />
                    <FileText className="w-5 h-5 text-brand absolute animate-pulse" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-display font-medium text-white tracking-wide">Retrieving Document...</p>
                    <p className="text-xs text-text-muted font-mono mt-1">Connecting to Google Drive Secure Servers</p>
                  </div>
                </div>
              )}

              {/* PDF Preview Iframe */}
              <iframe
                src="https://drive.google.com/file/d/1JP15ubKgGyblQBnMZ9sHZBgaNgoR8ZEb/preview"
                className="w-full h-[65vh] sm:h-[70vh] rounded-xl border border-white/5 bg-neutral-950 shadow-inner z-10"
                allow="autoplay"
                title="Mohammed Safwan Shaukat Ainarkar Resume"
                onLoad={() => setIsLoading(false)}
              />

              {/* Mobile Backup Link (in case iframe has loading issues or to provide easy access) */}
              <div className="w-full mt-4 flex flex-col sm:flex-row justify-between items-center bg-neutral-900/40 border border-white/5 rounded-xl px-4 py-3 gap-3 z-10">
                <span className="text-xs text-text-secondary font-sans text-center sm:text-left">
                  Having trouble viewing the embedded document?
                </span>
                <button
                  onClick={handleOpenInDrive}
                  className="text-xs font-semibold text-brand hover:text-brand-hover transition-colors flex items-center space-x-1 uppercase tracking-wider font-display cursor-pointer"
                >
                  <span>Open directly in Google Drive</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
