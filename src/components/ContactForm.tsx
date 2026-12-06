import React, { useEffect, useRef, useState } from 'react';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  emailConfig,
  isEmailJsConfigured,
  isRecaptchaConfigured,
} from '../config/emailConfig';
import { getMailtoUrl } from '../utils/contactLinks';

interface FormValues {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
  // Honeypot field — must remain blank
  honeypot: string;
}

interface FormErrors {
  from_name?: string;
  from_email?: string;
  subject?: string;
  message?: string;
}

const LIMITS = {
  nameMax: 80,
  emailMax: 120,
  subjectMax: 120,
  messageMin: 10,
  messageMax: 2000,
};

const THROTTLE_STORAGE_KEY = 'safwan_portfolio_last_contact_ts';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function formatEmailJsError(error: unknown): string {
  const extractReason = (): { status?: number; text?: string } => {
    if (error instanceof EmailJSResponseStatus) {
      return { status: error.status, text: error.text };
    }
    if (
      typeof error === 'object' &&
      error !== null &&
      'text' in error &&
      typeof (error as { text?: unknown }).text === 'string'
    ) {
      const errObj = error as { status?: number; text: string };
      return { status: errObj.status, text: errObj.text };
    }
    if (error instanceof Error && error.message) {
      return { text: error.message };
    }
    return {};
  };

  const { status, text } = extractReason();
  const normalized = (text || '').toLowerCase();

  if (normalized.includes('template id not found')) {
    return 'Your message could not be sent via the web form because the configured EmailJS Template ID was not found in the EmailJS dashboard (EmailJS Template IDs usually start with "template_"). Your text is preserved below—please use "Send via Email App" instead.';
  }

  if (text) {
    const statusSuffix = status ? ` (HTTP ${status})` : '';
    return `Your message could not be sent (${text}${statusSuffix}). Please try again or use "Send via Email App" below.`;
  }

  return 'Your message could not be sent. Please try again or contact me directly by email.';
}

export const ContactForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    from_name: '',
    from_email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>(
    'idle'
  );
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const [cooldownRemainingSec, setCooldownRemainingSec] = useState<number>(0);

  const isSubmittingRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const subjectInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const configured = isEmailJsConfigured();
  const recaptchaActive = isRecaptchaConfigured();

  // Sync cooldown timer from localStorage
  useEffect(() => {
    const computeRemaining = () => {
      try {
        const raw = localStorage.getItem(THROTTLE_STORAGE_KEY);
        if (!raw) return 0;
        const lastTs = Number(raw);
        if (!Number.isFinite(lastTs)) return 0;
        const diff = emailConfig.cooldownMs - (Date.now() - lastTs);
        return diff > 0 ? Math.ceil(diff / 1000) : 0;
      } catch {
        return 0;
      }
    };

    setCooldownRemainingSec(computeRemaining());
    const interval = window.setInterval(() => {
      setCooldownRemainingSec(computeRemaining());
    }, 1000);

    return () => window.clearInterval(interval);
  }, [status]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = form.from_name.trim();
    const email = form.from_email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name) {
      nextErrors.from_name = 'Full name is required.';
    } else if (name.length < 2) {
      nextErrors.from_name = 'Please enter at least 2 characters.';
    } else if (name.length > LIMITS.nameMax) {
      nextErrors.from_name = `Full name must be ${LIMITS.nameMax} characters or fewer.`;
    }

    if (!email) {
      nextErrors.from_email = 'Email address is required.';
    } else if (email.length > LIMITS.emailMax) {
      nextErrors.from_email = `Email must be ${LIMITS.emailMax} characters or fewer.`;
    } else if (!EMAIL_REGEX.test(email)) {
      nextErrors.from_email = 'Please enter a valid email address.';
    }

    if (!subject) {
      nextErrors.subject = 'Subject is required.';
    } else if (subject.length < 3) {
      nextErrors.subject = 'Please enter a short descriptive subject.';
    } else if (subject.length > LIMITS.subjectMax) {
      nextErrors.subject = `Subject must be ${LIMITS.subjectMax} characters or fewer.`;
    }

    if (!message) {
      nextErrors.message = 'Message is required.';
    } else if (message.length < LIMITS.messageMin) {
      nextErrors.message = `Please write at least ${LIMITS.messageMin} characters.`;
    } else if (message.length > LIMITS.messageMax) {
      nextErrors.message = `Message must be ${LIMITS.messageMax} characters or fewer.`;
    }

    return nextErrors;
  };

  const focusFirstError = (validationErrors: FormErrors) => {
    if (validationErrors.from_name) {
      nameInputRef.current?.focus();
    } else if (validationErrors.from_email) {
      emailInputRef.current?.focus();
    } else if (validationErrors.subject) {
      subjectInputRef.current?.focus();
    } else if (validationErrors.message) {
      messageInputRef.current?.focus();
    }
  };

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field !== 'honeypot' && errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.info('[ContactForm] Submit triggered.');

    // Prevent simultaneous duplicate submissions
    if (isSubmittingRef.current || status === 'sending') {
      console.warn('[ContactForm] Blocked duplicate submission while sending.');
      return;
    }

    // Honeypot check — silently ignore automated bot submissions
    if (values.honeypot.trim().length > 0) {
      console.warn('[ContactForm] Submission ignored by honeypot check.');
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      console.info(
        '[ContactForm] Validation failed on fields:',
        Object.keys(validationErrors)
      );
      setErrors(validationErrors);
      setStatus('error');
      setFeedbackMessage('Please fix the highlighted fields above before sending.');
      focusFirstError(validationErrors);
      return;
    }

    if (!configured) {
      console.error('[ContactForm] EmailJS configuration is missing.');
      setStatus('error');
      setFeedbackMessage(
        'EmailJS is not configured in this environment yet. Please use the Email Me or WhatsApp options below.'
      );
      return;
    }

    if (cooldownRemainingSec > 0) {
      console.info('[ContactForm] Submission throttled by cooldown.');
      setStatus('error');
      setFeedbackMessage(
        `Please wait ${cooldownRemainingSec}s before sending another message.`
      );
      return;
    }

    isSubmittingRef.current = true;
    setStatus('sending');
    setFeedbackMessage('');

    try {
      const templateParams = {
        from_name: values.from_name.trim(),
        from_email: values.from_email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      };

      console.info('[ContactForm] Sending message via EmailJS SDK...');

      const response = await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        templateParams,
        { publicKey: emailConfig.publicKey }
      );

      console.info('[ContactForm] EmailJS response received:', {
        status: response.status,
        text: response.text,
      });

      if (response.status < 200 || response.status >= 300) {
        throw response;
      }

      try {
        localStorage.setItem(THROTTLE_STORAGE_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors in restricted browsing modes
      }

      setStatus('success');
      setFeedbackMessage(
        'Your message has been sent successfully. Thank you for contacting me!'
      );
      setValues({
        from_name: '',
        from_email: '',
        subject: '',
        message: '',
        honeypot: '',
      });
      setErrors({});
    } catch (error) {
      const errStatus =
        typeof error === 'object' && error !== null && 'status' in error
          ? (error as { status?: unknown }).status
          : undefined;
      const errText =
        typeof error === 'object' && error !== null && 'text' in error
          ? (error as { text?: unknown }).text
          : error instanceof Error
            ? error.message
            : 'Unknown error';

      console.warn('[ContactForm] EmailJS request could not be completed:', {
        status: errStatus,
        reason: errText,
      });

      // Preserve user-entered values when sending fails so they can retry or send via mailto
      setStatus('error');
      setFeedbackMessage(formatEmailJsError(error));
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const buildFallbackMailtoUrl = () => {
    const subjectText = values.subject.trim()
      ? `Portfolio Contact: ${values.subject.trim()}`
      : 'Portfolio Contact';
    const bodyParts = [
      values.message.trim() || 'Hello Safwan,',
      '',
      values.from_name.trim() ? `From: ${values.from_name.trim()}` : '',
      values.from_email.trim() ? `Reply Email: ${values.from_email.trim()}` : '',
    ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));
    return `mailto:${emailConfig.fixedRecipientEmail}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyParts.join('\n'))}`;
  };

  return (
    <div className="rounded-2xl border border-[#24334D] bg-[#111D32] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#24334D] pb-5 mb-6">
        <div>
          <p className="font-mono text-xs text-[#22D3EE]">
            Website Contact Form
          </p>
          <h3 className="mt-0.5 text-xl font-semibold text-[#F8FAFC]">
            Send a Message
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
            Delivers directly to{' '}
            <span className="font-mono text-[#CBD5E1]">
              {emailConfig.fixedRecipientEmail}
            </span>{' '}
            without opening an email application.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono text-[#94A3B8]">
          <ShieldCheck className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          <span>
            {recaptchaActive
              ? 'Honeypot · Throttle · reCAPTCHA active'
              : 'Honeypot · Throttle active · CAPTCHA: Not configured'}
          </span>
        </div>
      </div>

      {/* Honest EmailJS Setup Banner only if credentials were intentionally removed */}
      {!configured && (
        <div
          role="note"
          className="mb-6 rounded-xl border border-[#F59E0B]/40 bg-[#0D1628] p-4"
        >
          <div className="flex items-start gap-3">
            <Info
              className="h-4 w-4 text-[#F59E0B] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div className="space-y-2 text-xs sm:text-sm text-[#CBD5E1]">
              <p className="font-semibold text-[#F59E0B]">
                EmailJS Configuration Required
              </p>
              <p className="text-[#94A3B8] leading-relaxed">
                This form requires EmailJS configuration in{' '}
                <code className="text-[#F8FAFC]">src/config/emailConfig.ts</code> or{' '}
                <code className="text-[#F8FAFC]">.env.local</code>. You can still
                contact me directly using your email app:
              </p>
              <a
                href={getMailtoUrl()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email Me ({emailConfig.fixedRecipientEmail})</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot anti-bot field (hidden from users and screen readers) */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label htmlFor="contact-honeypot">Company Website</label>
          <input
            id="contact-honeypot"
            name="company_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.honeypot}
            onChange={(e) => handleFieldChange('honeypot', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold text-[#CBD5E1] mb-2"
            >
              Full Name <span className="text-[#22D3EE]">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="contact-name"
              name="from_name"
              type="text"
              required
              maxLength={LIMITS.nameMax}
              autoComplete="name"
              value={values.from_name}
              onChange={(e) => handleFieldChange('from_name', e.target.value)}
              aria-invalid={Boolean(errors.from_name)}
              aria-describedby={
                errors.from_name ? 'contact-name-error' : undefined
              }
              placeholder="e.g., Priya Sharma"
              className={`w-full rounded-lg border bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none transition-colors ${
                errors.from_name
                  ? 'border-[#F59E0B] focus:border-[#F59E0B]'
                  : 'border-[#24334D] focus:border-[#22D3EE]'
              }`}
            />
            {errors.from_name && (
              <p
                id="contact-name-error"
                role="alert"
                className="mt-1.5 text-xs text-[#F59E0B]"
              >
                {errors.from_name}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold text-[#CBD5E1] mb-2"
            >
              Email Address <span className="text-[#22D3EE]">*</span>
            </label>
            <input
              ref={emailInputRef}
              id="contact-email"
              name="from_email"
              type="email"
              required
              maxLength={LIMITS.emailMax}
              autoComplete="email"
              value={values.from_email}
              onChange={(e) => handleFieldChange('from_email', e.target.value)}
              aria-invalid={Boolean(errors.from_email)}
              aria-describedby={
                errors.from_email ? 'contact-email-error' : undefined
              }
              placeholder="you@company.com"
              className={`w-full rounded-lg border bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none transition-colors ${
                errors.from_email
                  ? 'border-[#F59E0B] focus:border-[#F59E0B]'
                  : 'border-[#24334D] focus:border-[#22D3EE]'
              }`}
            />
            {errors.from_email && (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-1.5 text-xs text-[#F59E0B]"
              >
                {errors.from_email}
              </p>
            )}
          </div>
        </div>

        {/* Subject */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <label
              htmlFor="contact-subject"
              className="block text-xs font-semibold text-[#CBD5E1]"
            >
              Subject <span className="text-[#22D3EE]">*</span>
            </label>
            <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
              {values.subject.length}/{LIMITS.subjectMax}
            </span>
          </div>
          <input
            ref={subjectInputRef}
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={LIMITS.subjectMax}
            value={values.subject}
            onChange={(e) => handleFieldChange('subject', e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={
              errors.subject ? 'contact-subject-error' : undefined
            }
            placeholder="e.g., Junior SOC Analyst Opportunity / Technical Discussion"
            className={`w-full rounded-lg border bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none transition-colors ${
              errors.subject
                ? 'border-[#F59E0B] focus:border-[#F59E0B]'
                : 'border-[#24334D] focus:border-[#22D3EE]'
            }`}
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              role="alert"
              className="mt-1.5 text-xs text-[#F59E0B]"
            >
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold text-[#CBD5E1]"
            >
              Message <span className="text-[#22D3EE]">*</span>
            </label>
            <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
              {values.message.length}/{LIMITS.messageMax}
            </span>
          </div>
          <textarea
            ref={messageInputRef}
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={LIMITS.messageMax}
            value={values.message}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? 'contact-message-error' : undefined
            }
            placeholder="Write your message here..."
            className={`w-full rounded-lg border bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none transition-colors resize-y ${
              errors.message
                ? 'border-[#F59E0B] focus:border-[#F59E0B]'
                : 'border-[#24334D] focus:border-[#22D3EE]'
            }`}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs text-[#F59E0B]"
            >
              {errors.message}
            </p>
          )}
        </div>

        {/* Status Notification */}
        {status === 'success' && feedbackMessage && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-2.5 rounded-xl border border-[#22C55E]/40 bg-[#22C55E]/10 p-4 text-xs sm:text-sm text-[#22C55E]"
          >
            <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{feedbackMessage}</span>
          </div>
        )}

        {status === 'error' && feedbackMessage && (
          <div
            role="alert"
            aria-live="assertive"
            className="space-y-3 rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 p-4 text-xs sm:text-sm text-[#F59E0B]"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{feedbackMessage}</span>
            </div>
            <div className="pl-6">
              <a
                href={buildFallbackMailtoUrl()}
                className="inline-flex items-center gap-2 rounded-lg border border-[#F59E0B]/50 bg-[#080D18] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                <span>Send via Email App (Preserves Your Message)</span>
              </a>
            </div>
          </div>
        )}

        {/* Submit Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            disabled={
              status === 'sending' || !configured || cooldownRemainingSec > 0
            }
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3 text-sm font-semibold text-[#F8FAFC] hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-55 transition-colors whitespace-nowrap shrink-0"
          >
            {status === 'sending' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : cooldownRemainingSec > 0 ? (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Wait {cooldownRemainingSec}s</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Message</span>
              </>
            )}
          </button>

          <p className="text-xs text-[#94A3B8]">
            {recaptchaActive
              ? 'Protected with Google reCAPTCHA.'
              : 'CAPTCHA: Not configured (optional). Honeypot and rate throttling remain active.'}
          </p>
        </div>
      </form>
    </div>
  );
};
