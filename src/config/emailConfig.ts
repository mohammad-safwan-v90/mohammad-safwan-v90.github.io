import { siteContent } from '../content/siteContent';

export interface EmailJsConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
  recaptchaSiteKey: string;
  fixedRecipientEmail: string;
  cooldownMs: number;
}

function cleanEnvValue(value: string | undefined): string {
  return typeof value === 'string' ? value.trim() : '';
}

function isPlaceholder(value: string): boolean {
  if (!value) return true;
  const normalized = value.toLowerCase();
  return (
    normalized.startsWith('your_') ||
    normalized.startsWith('my_') ||
    normalized.includes('placeholder') ||
    normalized === 'changeme'
  );
}

// Centralized public browser EmailJS configuration (client-safe identifiers only;
// never store private keys or passwords in frontend code).
export const emailConfig: EmailJsConfig = {
  serviceId: 'service_xcfsvyj',
  templateId: 'template_ewp0gdh',
  publicKey: 'ESyToKpClMiOpG3SL',
  recaptchaSiteKey: cleanEnvValue(import.meta.env.VITE_RECAPTCHA_SITE_KEY),
  // Fixed recipient — never overridden by form input
  fixedRecipientEmail: siteContent.personal.email,
  // 60-second client-side throttle between successful submissions
  cooldownMs: 60_000,
};

export function isEmailJsConfigured(config: EmailJsConfig = emailConfig): boolean {
  return (
    !isPlaceholder(config.serviceId) &&
    !isPlaceholder(config.templateId) &&
    !isPlaceholder(config.publicKey)
  );
}

export function isRecaptchaConfigured(
  config: EmailJsConfig = emailConfig
): boolean {
  return !isPlaceholder(config.recaptchaSiteKey);
}
