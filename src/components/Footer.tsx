import React from 'react';
import { ArrowUp, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { SectionId } from '../types/portfolio';

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#24334D] bg-[#080D18] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-[#F8FAFC]">
              {siteContent.personal.fullName}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">
              {siteContent.personal.headline} · {siteContent.personal.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#94A3B8]">
            {siteContent.navigation.slice(0, 6).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="hover:text-[#22D3EE] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#certifications"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('certifications');
              }}
              className="hover:text-[#22D3EE] transition-colors"
            >
              Certifications
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {siteContent.personal.githubUrl?.trim() && (
              <a
                href={siteContent.personal.githubUrl.trim()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Mohammad Safwan GitHub profile (opens in new tab)"
                className="inline-flex items-center gap-2 rounded-lg border border-[#22D3EE]/45 bg-[#0D1628] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] hover:bg-[#111D32] transition-colors whitespace-nowrap shrink-0"
              >
                <FolderGit2 className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#0D1628] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#24334D]/80 pt-6 text-xs text-[#64748B]">
          <p>
            © {new Date().getFullYear()} {siteContent.personal.fullName}. All
            rights reserved.
          </p>
          <p className="font-mono">
            Content managed in src/content/siteContent.ts
          </p>
        </div>
      </div>
    </footer>
  );
};
