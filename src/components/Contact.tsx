import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, ShieldAlert, Terminal, Eye, Copy } from 'lucide-react';
import { personalInfo } from '../data';
import { ContactMessage } from '../types';
import StatusLED from './StatusLED';

interface ContactProps {
  triggerToast: (title: string, message: string, type: 'success' | 'info' | 'warning', iconType?: 'mail' | 'whatsapp' | 'phone' | 'success') => void;
  onViewResume?: () => void;
}

export default function Contact({ triggerToast, onViewResume }: ContactProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  // Contact form state
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Local storage queries state for real-time interaction
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Load existing messages on mount
  useEffect(() => {
    const saved = localStorage.getItem('portfolio_messages');
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse messages', e);
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setErrorMsg('Please populate all input fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg('Please specify a valid email address.');
      return;
    }

    setIsSubmitting(true);

    const accessKey = (import.meta as any).env.VITE_WEB3FORMS_ACCESS_KEY;

    if (accessKey && accessKey.trim() !== '') {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
            from_name: `Portfolio Recruiter: ${name.trim()}`,
            to_email: personalInfo.contact.email
          })
        });

        const data = await response.json();

        if (data.success) {
          const newMessage: ContactMessage = {
            id: `msg-${Date.now()}`,
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
            timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            read: false
          };

          const updatedMessages = [newMessage, ...messages];
          setMessages(updatedMessages);
          localStorage.setItem('portfolio_messages', JSON.stringify(updatedMessages));

          setIsSubmitting(false);
          setSubmitSuccess(true);
          setFormData({ name: '', email: '', subject: '', message: '' });

          triggerToast(
            "Message Sent Directly!", 
            "Your message payload has been successfully dispatched straight to Safwan's Gmail inbox!", 
            "success", 
            "success"
          );

          setTimeout(() => setSubmitSuccess(false), 5000);
          return;
        } else {
          throw new Error(data.message || "Form delivery failed");
        }
      } catch (err) {
        console.warn("Direct dispatch error, routing to fallback:", err);
        triggerToast(
          "Direct Transmission Failed", 
          "Web3Forms API rejected payload. Initiating local mailto fallback...", 
          "warning", 
          "mail"
        );
      }
    } else {
      // Guide the user that they can set up a direct free submission key
      triggerToast(
        "Direct Delivery Key Missing", 
        "Add VITE_WEB3FORMS_ACCESS_KEY in your Secrets panel for instant Gmail delivery. Redirecting to standard mail client...", 
        "warning", 
        "mail"
      );
    }

    // Fallback standard mailto flow (triggers when key is missing or direct submit fails)
    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      read: false
    };

    const updatedMessages = [newMessage, ...messages];
    setMessages(updatedMessages);
    localStorage.setItem('portfolio_messages', JSON.stringify(updatedMessages));

    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });

    const mailtoUrl = `mailto:${personalInfo.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Hello Safwan,\n\n${message}\n\n---\nSender: ${name} (${email})`
    )}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 1000);

    setTimeout(() => setSubmitSuccess(false), 5000);
  };


  const clearMessagesLog = () => {
    localStorage.removeItem('portfolio_messages');
    setMessages([]);
  };

  const handleWhatsAppPhoneClick = (e: React.MouseEvent) => {
    e.preventDefault();

    const cleanPhone = personalInfo.contact.phone.replace(/[^\d]/g, '');
    const messageText = `Hello Mohammad Safwan,

I came across your cybersecurity portfolio and was impressed by your work.

We would like to discuss a potential paid internship or entry-level cybersecurity opportunity with you.

Company:
Position:

Please let me know a convenient time to connect.

Kind regards,`;

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappAppUrl = `whatsapp://send?phone=${cleanPhone}&text=${encodedMessage}`;
    const telUrl = `tel:${personalInfo.contact.phone.replace(/\s+/g, '')}`;

    triggerToast("Connecting via WhatsApp", "Attempting to launch WhatsApp secure chat...", "info", "whatsapp");

    let focusLost = false;
    const onBlur = () => {
      focusLost = true;
    };

    window.addEventListener('blur', onBlur);

    // Try to trigger native WhatsApp app
    window.location.href = whatsappAppUrl;

    setTimeout(() => {
      window.removeEventListener('blur', onBlur);
      if (!focusLost && document.visibilityState === 'visible') {
        triggerToast("WhatsApp Unavailable", "Launching default phone dialer...", "info", "phone");
        window.location.href = telUrl;
      }
    }, 1200);
  };

  const emailSubject = "Opportunity to Connect";
  const emailBody = `Hello Mohammad Safwan,

I hope you're doing well.

Company:
Position:
Location:

Message:


Kind regards,`;

  const emailMailtoUrl = `mailto:${personalInfo.contact.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const contactDetails = [
    {
      icon: <Phone className="w-5 h-5 text-brand" />,
      label: 'WhatsApp Chat / Phone',
      value: personalInfo.contact.phone,
      href: personalInfo.contact.whatsapp
    },
    {
      icon: <Mail className="w-5 h-5 text-brand" />,
      label: 'Email Inbox',
      value: personalInfo.contact.email,
      href: emailMailtoUrl
    },
    {
      icon: <MapPin className="w-5 h-5 text-brand" />,
      label: 'Geographic Location',
      value: personalInfo.location,
      href: `https://maps.google.com/?q=${encodeURIComponent(personalInfo.location)}`
    }
  ];

  const socialChannels = [
    { icon: <Github className="w-5 h-5" />, href: personalInfo.contact.github, label: 'GitHub' },
    { icon: <Linkedin className="w-5 h-5" />, href: personalInfo.contact.linkedin, label: 'LinkedIn' }
  ];

  return (
    <section id="contact" className="py-24 bg-bg-secondary relative overflow-hidden" ref={ref}>
      {/* Background glowing particles */}
      <div className="glow-red w-[500px] h-[500px] top-1/2 -left-10 -translate-y-1/2 opacity-15" />
      <div className="glow-subtle w-[400px] h-[400px] bottom-0 right-0 opacity-15" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
          <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">ESTABLISH CONNECTION //</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let's Build Something Together
          </h2>
          <div className="h-[2px] w-12 bg-brand mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left Column: Coordinates */}
          <div className="lg:col-span-5 space-y-8 h-full flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-display text-xl font-bold text-white tracking-wide">
                Contact Coordinates
              </h3>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed max-w-md">
                Have a job opening, an internship opportunity, or a collaborative software/network project? Reach out directly via phone, email, or by populating the message terminal.
              </p>

              {/* Coordinates List */}
              <div className="space-y-4">
                {contactDetails.map((detail, idx) => {
                  const isEmail = detail.label.toLowerCase().includes('email');
                  const isWhatsApp = detail.label.toLowerCase().includes('whatsapp');
                  
                  return (
                    <div
                      key={idx}
                      className="glass-card rounded-2xl border border-border-subtle flex items-center justify-between hover:border-brand/30 transition-all duration-300 relative group"
                    >
                      <a
                        href={detail.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => {
                          if (isEmail) {
                            triggerToast("Launching Mail Client", `Directing you to send an email to ${personalInfo.contact.email} with professional opportunity & meeting template!`, "info", "mail");
                          } else if (isWhatsApp) {
                            handleWhatsAppPhoneClick(e);
                          }
                        }}
                        className="flex items-center space-x-4 cursor-pointer flex-1 p-4"
                      >
                        <div className="p-3 bg-neutral-900 border border-border-subtle text-brand rounded-xl">
                          {detail.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-mono text-[9px] text-text-muted uppercase tracking-widest">{detail.label}</p>
                          <p className="text-xs sm:text-sm font-semibold text-white mt-0.5 truncate">{detail.value}</p>
                        </div>
                      </a>
                      {isEmail && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            navigator.clipboard.writeText(detail.value);
                            triggerToast("Email Copied!", "Safwan's email address has been copied to your clipboard.", "success");
                          }}
                          className="p-2.5 bg-neutral-900 hover:bg-brand/10 hover:text-brand border border-white/5 rounded-xl text-text-secondary hover:text-white transition-all cursor-pointer mr-4 z-10"
                          title="Copy Email Address"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Resume Action & Status (NEW) */}
              <div className="glass-card p-5 rounded-2xl border border-border-subtle bg-neutral-950/20 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-brand uppercase tracking-widest font-bold">RECRUITER ACTION REQUIRED //</span>
                  <span className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center space-x-2">
                    <StatusLED className="h-2 w-2" />
                    <span className="font-mono text-[8px] text-emerald-400 font-bold tracking-wider uppercase">
                      Available for Paid Internship | Entry-Level Cybersecurity Roles
                    </span>
                  </span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed font-sans">
                  Available for Entry-Level Cybersecurity, SOC Operations, System Admin or Cloud Infrastructure roles.
                </p>
                {onViewResume && (
                  <button
                    onClick={onViewResume}
                    className="w-full font-display text-[10px] font-bold uppercase tracking-widest text-center py-3 bg-brand text-white rounded-xl shadow-[0_4px_15px_rgba(255,77,90,0.2)] hover:bg-brand-hover transition-all cursor-pointer"
                  >
                    View &amp; Download Resume
                  </button>
                )}
              </div>
            </div>

            {/* Social channels card */}
            <div className="glass-card p-6 rounded-3xl border border-border-subtle bg-gradient-to-br from-neutral-950/40 to-neutral-900/40 space-y-4 mt-8">
              <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider">Professional Networks</h4>
              <div className="flex items-center space-x-4">
                {socialChannels.map((chan, i) => (
                  <a
                    key={i}
                    href={chan.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-neutral-900 border border-border-subtle hover:border-brand/40 py-3 rounded-xl text-text-secondary hover:text-white flex items-center justify-center space-x-2 transition-all cursor-pointer"
                  >
                    {chan.icon}
                    <span className="font-display font-semibold text-xs">{chan.label}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Contact Terminal Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl overflow-hidden border border-border-subtle shadow-xl">
              
              {/* Form Window Header */}
              <div className="bg-neutral-950/85 px-6 py-4 border-b border-border-subtle flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest flex items-center space-x-1.5">
                  <Terminal className="w-3.5 h-3.5 text-brand" />
                  <span>transmission_port.sh</span>
                </span>
              </div>

              {/* Main Interactive Form */}
              <form onSubmit={handleFormSubmit} className="p-6 md:p-8 space-y-5 bg-neutral-950/10">
                
                {/* Name & Email Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="font-mono text-[10px] text-text-secondary uppercase tracking-wider font-semibold">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-900/80 border border-border-subtle text-white text-xs sm:text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40 transition-all placeholder-text-muted"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="font-mono text-[10px] text-text-secondary uppercase tracking-wider font-semibold">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="e.g. recruiter@company.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-900/80 border border-border-subtle text-white text-xs sm:text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40 transition-all placeholder-text-muted"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="font-mono text-[10px] text-text-secondary uppercase tracking-wider font-semibold">
                    Transmission Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    placeholder="e.g. Interview Scheduling // SOC Analyst Intern"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-900/80 border border-border-subtle text-white text-xs sm:text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40 transition-all placeholder-text-muted"
                  />
                </div>

                {/* Message Body */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="font-mono text-[10px] text-text-secondary uppercase tracking-wider font-semibold">
                    Payload Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Type your transmission detail here..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-900/80 border border-border-subtle text-white text-xs sm:text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-brand/60 focus:ring-1 focus:ring-brand/40 transition-all placeholder-text-muted resize-none"
                  />
                </div>

                {/* Feedback Logs */}
                <AnimatePresence mode="wait">
                  {errorMsg && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-xl text-xs flex items-center space-x-2 font-mono"
                    >
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </motion.div>
                  )}

                  {submitSuccess && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="bg-green-500/10 border border-green-500/20 text-green-400 p-3.5 rounded-xl text-xs flex items-center space-x-2 font-mono"
                    >
                      <CheckCircle className="w-4 h-4 shrink-0" />
                      <span>Transmission completed successfully! Message logged below.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full font-display text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-brand to-brand-hover py-4 rounded-xl hover:shadow-[0_4px_20px_rgba(255,77,90,0.35)] active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message Payload</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* RECRUITER REALTIME DEMO LOGGER (DURABLE CLIENT INBOX MONITOR) */}
        <div className="max-w-6xl mx-auto mt-16">
          <div className="glass-card p-6 rounded-3xl border border-border-subtle bg-black/40">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-white/5 gap-4">
              <div className="flex items-center space-x-2.5">
                <Terminal className="w-5 h-5 text-brand" />
                <div>
                  <h4 className="font-display font-bold text-white text-sm uppercase tracking-wide">Simulated Recruiter Transmission Console</h4>
                  <p className="text-[10px] text-text-muted font-mono uppercase mt-0.5">Real-time local message records register here</p>
                </div>
              </div>
              {messages.length > 0 && (
                <button
                  onClick={clearMessagesLog}
                  className="font-mono text-[9px] font-bold text-red-400/80 hover:text-red-400 uppercase tracking-widest bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Clear Terminal Memory
                </button>
              )}
            </div>

            <div className="mt-4 space-y-3 font-mono text-xs max-h-60 overflow-y-auto">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 bg-[#080808] border border-white/5 rounded-xl space-y-2 group hover:border-brand/20 transition-all duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px]">
                      <div className="flex items-center space-x-2 flex-wrap">
                        <span className="text-brand font-bold">[ {msg.timestamp} ]</span>
                        <span className="text-white font-semibold">{msg.name}</span>
                        <span className="text-text-muted">&lt;{msg.email}&gt;</span>
                      </div>
                      <span className="bg-brand/10 text-brand text-[9px] px-2 py-0.5 rounded border border-brand/20 uppercase tracking-widest flex items-center space-x-1">
                        <Eye className="w-3 h-3" />
                        <span>Registered</span>
                      </span>
                    </div>
                    <div className="text-[11px] text-text-secondary leading-normal">
                      <span className="text-brand font-medium">Subject:</span> {msg.subject}
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed pl-4 border-l border-brand/30 italic">
                      "{msg.message}"
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>

              {messages.length === 0 && (
                <div className="py-12 text-center text-text-muted space-y-1">
                  <p>&gt; CONSOLE STATUS: idle_waiting_for_payload</p>
                  <p className="text-[11px] text-text-muted uppercase">Submit the contact form above to test real-time record transmission logging</p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
