# Portfolio V2 — Mohammad Safwan Shaukat Ainarkar

A static, client-side cybersecurity portfolio built with React, TypeScript, Vite, Tailwind CSS, Lucide React, Motion, and `@emailjs/browser`, structured for SOC Analyst L1 and Blue Team applications.

## Features

- **Centralised Content Configuration**: All portfolio text, projects, screenshots, certifications, skills, labs, and contact details live in `src/content/siteContent.ts`.
- **Google Drive Resume Delivery**: Separate **View Resume** (Drive preview) and **Download Resume** (Drive download endpoint) links configured in `src/content/siteContent.ts` with safe external link attributes and direct-request fallback.
- **EmailJS Contact Form & Multi-Channel Contact**: Client-side EmailJS contact form (`src/config/emailConfig.ts`) with validation, honeypot, rate throttling, fixed recipient (`msafwanainarkar3@gmail.com`), and `mailto:` fallback alongside WhatsApp, Phone/SMS, Copy Email, Share Portfolio, LinkedIn, and GitHub.
- **Featured Cybersecurity Case Studies**: Multi-tab modals for **RDRS (Ransomware Detection and Response System)** and **Nexora Systems (Active Directory Red Team Simulation Lab)**.
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Keyboard-accessible deterministic navigation across sections, case studies, resume, and external links.

## Local Development & EmailJS Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` (ignored by Git) and populate your public EmailJS values:
   ```bash
   cp .env.example .env.local
   ```
3. Run development server, type-check, and production build:
   ```bash
   npm run dev
   npm run lint
   npm run build
   ```

## Updating Google Drive Resume

Update `resume.driveFileId`, `resume.viewUrl`, and `resume.downloadUrl` in `src/content/siteContent.ts` and ensure Google Drive sharing is set to **Anyone with the link → Viewer**.

See `UPDATE_GUIDE.md` for complete step-by-step instructions on EmailJS configuration and portfolio content updates.
