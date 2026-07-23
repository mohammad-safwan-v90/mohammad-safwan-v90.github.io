import { Github, Linkedin, Mail, Phone, ChevronUp } from 'lucide-react';
import { personalInfo } from '../data';

interface FooterProps {
  triggerToast: (title: string, message: string, type: 'success' | 'info' | 'warning', iconType?: 'mail' | 'whatsapp' | 'phone' | 'success') => void;
}

export default function Footer({ triggerToast }: FooterProps) {
  const emailSubject = "Opportunity to Connect";
  const emailBody = `Hello Mohammad Safwan,

I hope you're doing well.

Company:
Position:
Location:

Message:


Kind regards,`;

  const emailMailtoUrl = `mailto:${personalInfo.contact.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const socialLinks = [
    { icon: <Github className="w-4 h-4" />, href: personalInfo.contact.github, label: 'GitHub' },
    { icon: <Linkedin className="w-4 h-4" />, href: personalInfo.contact.linkedin, label: 'LinkedIn' },
    { icon: <Mail className="w-4 h-4" />, href: emailMailtoUrl, label: 'Email' },
    { icon: <Phone className="w-4 h-4" />, href: personalInfo.contact.whatsapp, label: 'WhatsApp' }
  ];

  const quickLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact', id: 'contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-bg-primary border-t border-border-subtle pt-16 pb-12 relative overflow-hidden">
      {/* Decorative ambient glowing lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-brand/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between pb-8 border-b border-white/5">
          
          {/* Logo Column */}
          <div className="md:col-span-4 space-y-3">
            <button
              onClick={scrollToTop}
              className="font-display font-bold text-xl tracking-tight text-white flex items-center text-left focus:outline-none cursor-pointer"
            >
              M. SAFWAN<span className="text-brand">.</span>
            </button>
            <p className="text-xs text-text-muted leading-relaxed font-sans max-w-sm">
              Computer Science graduate specializing in Cloud Computing, Linux administration, cybersecurity protocols, and systems development.
            </p>
          </div>

          {/* Quick links Column */}
          <div className="md:col-span-5 flex flex-wrap gap-x-6 gap-y-2.5 justify-start md:justify-center">
            {quickLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="font-display text-xs font-semibold text-text-secondary hover:text-brand transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Social icons Column */}
          <div className="md:col-span-3 flex items-center justify-start md:justify-end space-x-3">
            {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  if (link.label === 'Email') {
                    triggerToast("Launching Mail Client", `Directing you to send an email to ${personalInfo.contact.email} with professional opportunity & meeting template!`, "info", "mail");
                  } else if (link.label === 'WhatsApp') {
                    triggerToast("Opening WhatsApp", "Initializing chat session with Safwan... Get ready to connect on WhatsApp!", "success", "whatsapp");
                  }
                }}
                className="w-9 h-9 border border-border-subtle rounded-full flex items-center justify-center text-text-secondary hover:text-white hover:bg-brand/10 hover:border-brand/35 transition-all duration-300 cursor-pointer"
                title={link.label}
              >
                {link.icon}
              </a>
            ))}

            {/* Scroll to Top Arrow Button */}
            <button
              onClick={scrollToTop}
              className="w-9 h-9 bg-neutral-900 border border-border-subtle text-text-secondary hover:text-brand rounded-full flex items-center justify-center hover:border-brand/40 transition-all cursor-pointer ml-4"
              title="Scroll to Top"
            >
              <ChevronUp className="w-4 h-4 animate-pulse" />
            </button>
          </div>

        </div>

        {/* Legal copyrights */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-text-muted uppercase tracking-wider">
          <div>
            © 2026 Mohammad Safwan Ainarkar. All Rights Reserved.
          </div>
          <div className="text-right flex items-center space-x-1.5">
            <span>Designed &amp; Developed by</span>
            <span className="text-white font-bold">Safwan Ainarkar</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
