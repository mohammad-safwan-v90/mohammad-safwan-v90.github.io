import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  FolderGit2,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Printer,
  Share2,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import {
  copyTextToClipboard,
  getGmailComposeUrl,
  getMailtoUrl,
  getSmsUrl,
  getTelUrl,
  getWhatsAppUrl,
} from '../utils/contactLinks';
import { ContactForm } from './ContactForm';
import { MotionReveal, StaggerCard, StaggerGrid } from './MotionPrimitives';
import { PrintFrameNotice } from './PrintFrameNotice';
import { SectionHeading } from './SectionHeading';

interface ContactSectionProps {
  onTriggerResume: () => void;
  onPrintProfileSummary: () => void;
  printPopupBlocked: boolean;
  onDismissPrintNotice: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onTriggerResume,
  onPrintProfileSummary,
  printPopupBlocked,
  onDismissPrintNotice,
}) => {
  const [emailStatus, setEmailStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [phoneStatus, setPhoneStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [gmailNotice, setGmailNotice] = useState<boolean>(false);
  const [mailtoNotice, setMailtoNotice] = useState<boolean>(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  const { personal, contact, resume } = siteContent;
  const whatsappUrl = getWhatsAppUrl();
  const gmailUrl = getGmailComposeUrl();
  const mailtoUrl = getMailtoUrl();
  const telUrl = getTelUrl();
  const smsUrl = getSmsUrl();

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(personal.email);
    setEmailStatus(ok ? 'copied' : 'error');
    setMailtoNotice(false);
    setTimeout(() => setEmailStatus('idle'), 3500);
  };

  const handleCopyPhone = async () => {
    const ok = await copyTextToClipboard(personal.phoneDisplay);
    setPhoneStatus(ok ? 'copied' : 'error');
    setTimeout(() => setPhoneStatus('idle'), 3500);
  };

  const handleGmailClick = () => {
    setGmailNotice(true);
    setMailtoNotice(false);
    setTimeout(() => setGmailNotice(false), 7000);
  };

  const handleEmailAppClick = () => {
    setMailtoNotice(true);
    setGmailNotice(false);
    setTimeout(() => setMailtoNotice(false), 6000);
  };

  const handleSharePortfolio = async () => {
    const shareUrl =
      typeof window !== 'undefined'
        ? window.location.href.split('#')[0]
        : personal.existingPortfolioUrl;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: siteContent.seo.title,
          text: `${personal.fullName} — ${personal.headline}`,
          url: shareUrl,
        });
        setShareStatus('Portfolio share dialog opened.');
        setTimeout(() => setShareStatus(null), 3000);
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
        // Fall through to clipboard copy if navigator.share fails
      }
    }

    const copied = await copyTextToClipboard(shareUrl);
    setShareStatus(
      copied
        ? 'Portfolio link copied to clipboard.'
        : 'Unable to copy automatically — please copy the URL from your browser address bar.'
    );
    setTimeout(() => setShareStatus(null), 3500);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#0D1628]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div className="max-w-3xl">
            <SectionHeading
              id="contact-heading"
              index="08. Contact"
              title={contact.heading}
              subtitle={contact.subheading}
            />
          </div>

          <div className="md:mb-12 flex flex-col items-start md:items-end gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              {personal.githubUrl?.trim() && (
                <a
                  href={personal.githubUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Mohammad Safwan GitHub profile (opens in new tab)"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#22D3EE]/45 bg-[#111D32] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] hover:bg-[#162540] transition-colors whitespace-nowrap shrink-0"
                >
                  <FolderGit2 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={handleSharePortfolio}
                aria-label="Share this portfolio"
                className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#111D32] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
              >
                <Share2 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>Share Portfolio</span>
              </button>
            </div>
            {shareStatus && (
              <p
                role="status"
                aria-live="polite"
                className="font-mono text-xs text-[#22D3EE]"
              >
                {shareStatus}
              </p>
            )}
          </div>
        </div>

        {/* Direct EmailJS Contact Form */}
        <MotionReveal className="mb-8">
          <ContactForm />
        </MotionReveal>

        {/* 5 Contact Cards Grid: WhatsApp (featured), Email, Phone, LinkedIn, GitHub */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* WhatsApp Card (Prominent) */}
          <StaggerCard hoverLift className="md:col-span-2 lg:col-span-2 flex flex-col justify-between rounded-2xl border border-[#22C55E]/40 bg-[#111D32] p-6 hover:border-[#22C55E]/80 soc-card-glow">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22C55E]/40 bg-[#080D18]">
                  <MessageCircle
                    className="h-5 w-5 text-[#22C55E]"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="font-mono text-xs font-medium text-[#22C55E]">
                    Fastest Direct Channel · WhatsApp
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold text-[#F8FAFC]">
                    WhatsApp Messaging
                  </h3>
                  <p className="mt-1 font-mono text-sm text-[#CBD5E1]">
                    {personal.phoneDisplay}
                  </p>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Mohammad Safwan on WhatsApp"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#22C55E] px-5 py-3 text-xs sm:text-sm font-semibold text-[#080D18] hover:bg-[#16A34A] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 border-t border-[#24334D] pt-4 text-xs text-[#94A3B8] leading-relaxed">
              Opens WhatsApp Web on desktop or the WhatsApp app on mobile with a
              pre-filled professional introduction that you can edit before
              sending.
            </p>
          </StaggerCard>

          {/* Phone & SMS Card */}
          <StaggerCard hoverLift className="flex flex-col justify-between rounded-2xl border border-[#24334D] bg-[#111D32] p-6 hover:border-[#3B82F6] soc-card-glow">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/40 bg-[#080D18]">
                <Phone className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-xs text-[#22D3EE]">Voice &amp; Text</p>
                <h3 className="mt-0.5 text-lg font-semibold text-[#F8FAFC]">
                  Phone
                </h3>
                <p className="mt-1 font-mono text-sm text-[#CBD5E1]">
                  {personal.phoneDisplay}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-[#24334D] pt-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={telUrl}
                  aria-label={`Call ${personal.phoneDisplay} on a compatible device`}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB] md:border md:border-[#24334D] md:bg-[#080D18] md:hover:border-[#22D3EE] md:hover:bg-[#0D1628] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="h-3.5 w-3.5 md:text-[#22D3EE]" aria-hidden="true" />
                  <span>Call Me</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label={`Copy phone number ${personal.phoneDisplay} to clipboard`}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] md:border-transparent md:bg-[#3B82F6] md:hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0"
                >
                  {phoneStatus === 'copied' ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#22C55E] md:text-[#F8FAFC]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 text-[#22D3EE] md:text-[#F8FAFC]"
                        aria-hidden="true"
                      />
                      <span>Copy Phone Number</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact on WhatsApp if desktop calling is unavailable"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#22C55E]/40 bg-[#080D18] px-3 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#22C55E] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 text-[#22C55E]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={smsUrl}
                  aria-label={`Send SMS to ${personal.phoneDisplay}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#24334D] bg-[#080D18] px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:border-[#22D3EE] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquare
                    className="h-3.5 w-3.5 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>Send SMS</span>
                </a>
              </div>

              {phoneStatus === 'copied' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="font-mono text-[11px] text-[#22C55E]"
                >
                  Phone number {personal.phoneDisplay} copied to clipboard.
                </p>
              )}
              {phoneStatus === 'error' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="font-mono text-[11px] text-[#F59E0B]"
                >
                  Clipboard unavailable — please select and copy {personal.phoneDisplay}.
                </p>
              )}

              <p className="text-[11px] text-[#94A3B8] leading-snug">
                Calling is supported on compatible devices. On desktop, copy the
                number or contact me through WhatsApp.
              </p>
            </div>
          </StaggerCard>

          {/* Email Card */}
          <StaggerCard hoverLift className="flex flex-col justify-between rounded-2xl border border-[#24334D] bg-[#111D32] p-6 hover:border-[#3B82F6] soc-card-glow">
            <div>
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/40 bg-[#080D18]">
                  <Mail className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-[#22D3EE]">
                    Professional Email
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold text-[#F8FAFC]">
                    Email
                  </h3>
                  <p className="mt-1 font-mono text-xs sm:text-sm text-[#CBD5E1] break-all">
                    {personal.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-[#24334D] pt-4">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleGmailClick}
                aria-label="Email Me by opening a Gmail compose window in a new tab"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email Me (Gmail)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={mailtoUrl}
                  onClick={handleEmailAppClick}
                  aria-label="Open Default Email App using mailto link"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#24334D] bg-[#080D18] px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:border-[#22D3EE] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink
                    className="h-3.5 w-3.5 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>Open Default Email App</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#24334D] bg-[#080D18] px-3 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
                >
                  {emailStatus === 'copied' ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#22C55E]"
                        aria-hidden="true"
                      />
                      <span className="text-[#22C55E]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 text-[#22D3EE]"
                        aria-hidden="true"
                      />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {emailStatus === 'copied' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="font-mono text-[11px] text-[#22C55E]"
                >
                  Email address copied to clipboard.
                </p>
              )}
              {emailStatus === 'error' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="font-mono text-[11px] text-[#F59E0B]"
                >
                  Clipboard unavailable — please select and copy {personal.email}.
                </p>
              )}

              {gmailNotice && emailStatus === 'idle' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-[11px] text-[#22D3EE] leading-snug"
                >
                  Gmail compose opened in a new tab. If Gmail is unavailable or
                  you are not signed in, use Open Default Email App, Copy Email,
                  or the Send Message form above.
                </p>
              )}

              {mailtoNotice && emailStatus === 'idle' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-[11px] text-[#94A3B8] leading-snug"
                >
                  Attempting to open your default email application. If nothing
                  opens, use <strong className="text-[#F8FAFC]">Email Me (Gmail)</strong>,{' '}
                  <strong className="text-[#F8FAFC]">Copy Email</strong>, or the
                  Send Message form above.
                </p>
              )}

              {!gmailNotice && !mailtoNotice && emailStatus === 'idle' && (
                <p className="text-[11px] text-[#94A3B8] leading-snug">
                  Opens Gmail compose in a new tab. If Gmail is unavailable, use
                  Open Default Email App, Copy Email, or the Send Message form
                  above.
                </p>
              )}
            </div>
          </StaggerCard>

          {/* LinkedIn Card */}
          <StaggerCard hoverLift className="flex">
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Mohammad Safwan LinkedIn profile"
              className="group flex w-full flex-col justify-between rounded-2xl border border-[#24334D] bg-[#111D32] p-6 hover:border-[#3B82F6] soc-card-glow"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#24334D] bg-[#080D18]">
                    <Linkedin className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-[#22D3EE]">
                      Professional Network
                    </p>
                    <h3 className="mt-0.5 text-lg font-semibold text-[#F8FAFC]">
                      LinkedIn
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#94A3B8] break-all">
                      linkedin.com/in/safwanainarkar
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#94A3B8] group-hover:text-[#22D3EE] transition-colors shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 border-t border-[#24334D] pt-4 text-xs font-medium text-[#22D3EE]">
                Open LinkedIn Profile
              </div>
            </a>
          </StaggerCard>

          {/* GitHub Card */}
          <StaggerCard hoverLift className="flex">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Mohammad Safwan GitHub profile"
              className="group flex w-full flex-col justify-between rounded-2xl border border-[#24334D] bg-[#111D32] p-6 hover:border-[#3B82F6] soc-card-glow"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#24334D] bg-[#080D18]">
                    <FolderGit2
                      className="h-5 w-5 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-[#22D3EE]">
                      Code &amp; Security Projects
                    </p>
                    <h3 className="mt-0.5 text-lg font-semibold text-[#F8FAFC]">
                      GitHub
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#94A3B8] break-all">
                      github.com/mohammad-safwan-v90
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#94A3B8] group-hover:text-[#22D3EE] transition-colors shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 border-t border-[#24334D] pt-4 text-xs font-medium text-[#22D3EE]">
                Open GitHub Profile
              </div>
            </a>
          </StaggerCard>
        </StaggerGrid>

        {/* Bottom Resume & Location Bar */}
        <MotionReveal className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-2xl border border-[#24334D] bg-[#111D32] p-6 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <MapPin
                className="h-4 w-4 text-[#22D3EE] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  {personal.location}
                </p>
                <p className="text-xs text-[#94A3B8]">{personal.availability}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Globe
                className="h-4 w-4 text-[#22D3EE] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  Published Portfolio
                </p>
                <a
                  href={personal.existingPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#22D3EE] hover:underline break-all"
                >
                  {personal.existingPortfolioUrl}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-3">
            {resume.enabled && resume.viewUrl ? (
              <>
                <a
                  href={resume.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                </a>
                <a
                  href={resume.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <a
                  href={resume.printUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={resume.printInstruction}
                  aria-label="Print Resume in Google Drive PDF viewer (opens in new tab)"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#22D3EE]/50 bg-[#0D1628] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] hover:bg-[#162540] transition-colors whitespace-nowrap shrink-0"
                >
                  <Printer className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span>Print Resume</span>
                </a>
                <button
                  type="button"
                  onClick={onPrintProfileSummary}
                  aria-label="Print My Profile Summary or save as PDF using browser print dialog"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#3B82F6]/60 bg-[#0D1628] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#3B82F6] hover:bg-[#162540] transition-colors whitespace-nowrap shrink-0"
                >
                  <FileCheck2 className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                  <span>Print My Profile Summary</span>
                </button>
                <div className="w-full space-y-1 lg:text-right text-[11px] text-[#94A3B8] leading-relaxed">
                  <p>{resume.printInstruction}</p>
                  <p className="text-[#64748B]">{resume.printUnavailableMessage}</p>
                </div>
                <div className="w-full">
                  <PrintFrameNotice
                    visible={printPopupBlocked}
                    onRetry={onPrintProfileSummary}
                    onDismiss={onDismissPrintNotice}
                  />
                </div>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onTriggerResume}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Resume Options</span>
                </button>
                <button
                  type="button"
                  onClick={onPrintProfileSummary}
                  aria-label="Print My Profile Summary or save as PDF using browser print dialog"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#3B82F6]/60 bg-[#0D1628] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#3B82F6] hover:bg-[#162540] transition-colors whitespace-nowrap shrink-0"
                >
                  <FileCheck2 className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                  <span>Print My Profile Summary</span>
                </button>
                <div className="w-full">
                  <PrintFrameNotice
                    visible={printPopupBlocked}
                    onRetry={onPrintProfileSummary}
                    onDismiss={onDismissPrintNotice}
                  />
                </div>
              </>
            )}
          </div>
        </MotionReveal>

        <p className="mt-4 text-xs text-[#64748B]">{contact.availabilityNote}</p>
      </div>
    </section>
  );
};
