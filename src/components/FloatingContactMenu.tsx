import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  PhoneCall,
  X,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import {
  copyTextToClipboard,
  getGmailComposeUrl,
  getMailtoUrl,
  getTelUrl,
  getWhatsAppUrl,
} from '../utils/contactLinks';

export const FloatingContactMenu: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open]);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(siteContent.personal.email);
    if (ok) {
      setCopiedField('email');
      setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    }
  };

  const handleCopyPhone = async () => {
    const ok = await copyTextToClipboard(siteContent.personal.phoneDisplay);
    if (ok) {
      setCopiedField('phone');
      setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5"
    >
      {open && (
        <div
          id="quick-contact-menu"
          role="menu"
          aria-label="Direct contact shortcuts"
          className="w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#24334D] bg-[#0D1628] p-2.5 shadow-2xl"
        >
          <div className="px-2.5 py-1.5 border-b border-[#24334D] mb-1.5">
            <p className="text-xs font-semibold text-[#F8FAFC]">
              Direct Contact
            </p>
            <p className="font-mono text-[11px] text-[#94A3B8]">
              {siteContent.personal.phoneDisplay}
            </p>
          </div>

          <a
            role="menuitem"
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#F8FAFC] hover:bg-[#111D32] transition-colors"
          >
            <MessageCircle
              className="h-4 w-4 text-[#22C55E] shrink-0"
              aria-hidden="true"
            />
            <span>WhatsApp</span>
          </a>

          <a
            role="menuitem"
            href={getGmailComposeUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#F8FAFC] hover:bg-[#111D32] transition-colors"
          >
            <Mail
              className="h-4 w-4 text-[#22D3EE] shrink-0"
              aria-hidden="true"
            />
            <span>Email Me (Gmail)</span>
          </a>

          <a
            role="menuitem"
            href={getMailtoUrl()}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:bg-[#111D32] hover:text-[#F8FAFC] transition-colors"
          >
            <ExternalLink
              className="h-3.5 w-3.5 text-[#94A3B8] shrink-0"
              aria-hidden="true"
            />
            <span>Open Default Email App</span>
          </a>

          <button
            type="button"
            role="menuitem"
            onClick={handleCopyEmail}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#F8FAFC] hover:bg-[#111D32] transition-colors"
          >
            {copiedField === 'email' ? (
              <>
                <Check
                  className="h-3.5 w-3.5 text-[#22C55E] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[#22C55E]">Email Copied</span>
              </>
            ) : (
              <>
                <Copy
                  className="h-3.5 w-3.5 text-[#22D3EE] shrink-0"
                  aria-hidden="true"
                />
                <span>Copy Email Address</span>
              </>
            )}
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handleCopyPhone}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#F8FAFC] hover:bg-[#111D32] transition-colors"
          >
            {copiedField === 'phone' ? (
              <>
                <Check
                  className="h-3.5 w-3.5 text-[#22C55E] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[#22C55E]">Phone Number Copied</span>
              </>
            ) : (
              <>
                <Copy
                  className="h-3.5 w-3.5 text-[#3B82F6] shrink-0"
                  aria-hidden="true"
                />
                <span>Copy Phone Number</span>
              </>
            )}
          </button>

          <a
            role="menuitem"
            href={getTelUrl()}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:bg-[#111D32] hover:text-[#F8FAFC] transition-colors"
          >
            <Phone
              className="h-3.5 w-3.5 text-[#3B82F6] shrink-0"
              aria-hidden="true"
            />
            <span>Call Me (Compatible Devices)</span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="quick-contact-menu"
        aria-label={open ? 'Close contact shortcut menu' : 'Open direct contact menu'}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-[#22D3EE]/55 bg-[#0D1628]/95 px-4 text-xs font-semibold text-[#F8FAFC] shadow-lg backdrop-blur-md hover:border-[#22D3EE] hover:bg-[#111D32] transition-colors"
      >
        {open ? (
          <>
            <X className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <PhoneCall className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            <span>Connect</span>
          </>
        )}
      </button>
    </div>
  );
};
