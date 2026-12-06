import React from 'react';
import { AlertTriangle, RotateCcw, X } from 'lucide-react';

interface PrintFrameNoticeProps {
  visible: boolean;
  onRetry: () => void;
  onDismiss: () => void;
}

export const PrintFrameNotice: React.FC<PrintFrameNoticeProps> = ({
  visible,
  onRetry,
  onDismiss,
}) => {
  if (!visible) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="mt-3 rounded-xl border border-[#F59E0B]/45 bg-[#080D18] p-3 text-left text-xs text-[#CBD5E1]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2">
          <AlertTriangle
            className="h-4 w-4 text-[#F59E0B] mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <div className="space-y-2">
            <p className="font-semibold text-[#F8FAFC]">
              Browser blocked the print window
            </p>
            <p className="text-[11px] text-[#94A3B8] leading-relaxed">
              Popups must be allowed for this portfolio so the standalone
              profile summary window can open. Allow popups in your browser
              settings or address bar, then retry.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#22D3EE]/50 bg-[#111D32] px-3 py-1.5 text-[11px] font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>Retry Print Window</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss popup blocked notice"
          className="rounded p-1 text-[#94A3B8] hover:text-[#F8FAFC]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
