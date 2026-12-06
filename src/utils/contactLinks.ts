import { siteContent } from '../content/siteContent';

export function getWhatsAppUrl(): string {
  const { whatsappNumber, whatsappDefaultMessage } = siteContent.personal;
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, '');
  const encodedText = encodeURIComponent(whatsappDefaultMessage);
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

export function getGmailComposeUrl(): string {
  const { email, emailSubject, emailBody } = siteContent.personal;
  const to = encodeURIComponent(email);
  const su = encodeURIComponent(emailSubject);
  const body = encodeURIComponent(emailBody);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${body}`;
}

export function getMailtoUrl(): string {
  const { email, emailSubject, emailBody } = siteContent.personal;
  const subject = encodeURIComponent(emailSubject);
  const body = encodeURIComponent(emailBody);
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

export function getTelUrl(): string {
  return `tel:${siteContent.personal.phoneTel}`;
}

export function getSmsUrl(): string {
  return `sms:${siteContent.personal.phoneTel}`;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy fallback
    }
  }

  if (typeof document === 'undefined') return false;

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const succeeded = document.execCommand('copy');
    document.body.removeChild(textarea);
    return succeeded;
  } catch {
    return false;
  }
}
