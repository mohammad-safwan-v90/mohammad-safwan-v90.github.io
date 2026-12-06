# Portfolio Content Update Guide

All portfolio data is centralised in **`src/content/siteContent.ts`** using strict TypeScript interfaces defined in **`src/types/portfolio.ts`**. You do not need to edit React components for routine content updates.

---

## 1. Changing Your Name or Headline

Open `src/content/siteContent.ts` and edit the `personal` object:

```ts
personal: {
  fullName: 'Mohammad Safwan Shaukat Ainarkar',
  shortName: 'Safwan Ainarkar',
  monogram: 'SA',
  headline: 'Aspiring SOC Analyst',
  supportingLine: 'Cybersecurity Intern · Defensive Security · Threat Detection · Networking · Linux',
  // ...
}
```

To also update search/social metadata, edit `index.html` (`<title>`, `<meta name="description">`, and OpenGraph tags) and `seo` inside `src/content/siteContent.ts`.

---

## 2. Updating Your About Section

Open `src/content/siteContent.ts` and edit the `about` object:

- `heading`: Section heading.
- `paragraphs`: Array of bio paragraphs.
- `careerObjective`: Highlighted career objective statement.
- `focusAreas`: Array of focus area labels.

To replace the `SA` monogram in the About card with a real photograph later:
1. Place your image inside `public/images/profile.jpg`.
2. Set `personal.profileImageUrl` to `'./images/profile.jpg'`.

---

## 3. Adding a Project

Open `src/content/siteContent.ts` and add a new `ProjectItem` object to the `projects` array:

```ts
{
  id: 'my-new-project',
  title: 'Project Title',
  shortTitle: 'Short Name',
  subtitle: 'Concise subtitle',
  classification: 'Defensive Security',
  status: 'completed', // 'completed' | 'in-progress' | 'planned'
  statusLabel: 'Completed Project',
  category: 'defensive-security', // 'defensive-security' | 'offensive-security' | 'development' | 'game-development'
  featured: false, // Set true to display in the top Featured Projects grid
  technologies: ['Python', 'Linux'],
  description: 'Clear summary of what was built.',
  highlights: ['Capability 1', 'Capability 2'],
  metrics: [{ label: 'Scope', value: 'Value', context: 'Accurate context' }],
  screenshots: [],
  repositoryUrl: 'https://github.com/mohammad-safwan-v90/...',
  caseStudy: {
    problemStatement: '...',
    objectives: ['...'],
    architecture: '...',
    implementation: ['...'],
    methodology: ['...'],
    engineeringChallenges: ['...'],
    testingEvidence: ['...'],
    results: ['...'],
    limitations: ['...'],
    futureImprovements: ['...'],
  },
}
```

---

## 4. Updating Project Progress

Find the project inside `projects` in `src/content/siteContent.ts` (for example, `id: 'nexora-systems'`) and update:

- `status`: `'in-progress'` -> `'completed'`
- `statusLabel`: `'In Progress'` -> `'Completed Project'`
- `contextNote`, `metrics`, `caseStudy.scenarios` (`status: 'planned' | 'implemented' | 'verified'`), `caseStudy.testingEvidence`, and `caseStudy.results`.

---

## 5. Adding or Replacing Project Screenshots

1. Save genuine PNG/JPG/WebP screenshots inside `public/screenshots/` (for example, `public/screenshots/rdrs-alerts.png`).
2. Add entries to that project's `screenshots` array in `src/content/siteContent.ts`:

```ts
screenshots: [
  {
    src: './screenshots/rdrs-alerts.png',
    alt: 'RDRS alert dashboard displaying simulated threat score',
    caption: 'RDRS Security Alerts & Threat Score View',
  },
],
```

The project card and case study modal will automatically display the screenshot and enable the fullscreen Lightbox viewer.

---

## 6. Adding Certifications or Training

Open `src/content/siteContent.ts` and add a new object to the `certifications` array (`completed` cards represent genuinely earned certificates). To edit WebAsha Technologies module statuses (`training-completed-exam-pending`, `scheduled`, `in-progress`, or `not-started`), update `trainingProgram.modules` in `src/content/siteContent.ts`:

```ts
{
  id: 'cert-id',
  title: 'Certification or Training Name',
  organization: 'Issuing Organisation',
  category: 'Credential Category',
  status: 'completed', // Use 'completed' ONLY for genuinely earned certificates
  statusLabel: 'Completed',
  dateLabel: 'Completion: Month Year',
  trainingPeriod: 'Optional training date range',
  score: 'Optional score',
  credits: 2, // Optional numeric credits
  topics: ['Topic 1', 'Topic 2'], // Optional topic list
  details: ['Key credential or training summary'],
  certificateUrl: 'https://...', // Optional: add ONLY when a real verified certificate file/URL exists
  certificatePreviewImage: './certificates/my-cert.png', // Optional genuine image preview
  certificatePreviewAlt: 'Certificate preview image description',
}
```

---

## 7. Adding Practical SOC Labs & Write-Ups

Open `src/content/siteContent.ts` and add a `SecurityLabEntry` object to `labs.entries`:

```ts
{
  id: 'win-event-4625-lab',
  title: 'Investigating Failed Logons (Event ID 4625)',
  category: 'Windows Event Log Analysis',
  date: 'December 2026',
  verificationStatus: 'Completed Lab',
  objective: 'Identify brute-force logon attempts from Windows Security logs.',
  environment: 'Isolated Windows 11 VM',
  tools: ['Event Viewer', 'PowerShell'],
  methodology: ['Filtered Event ID 4625 and correlated source IP/workstation fields.'],
  observations: ['Observed repeated logon type 3 failures within 60 seconds.'],
  evidence: ['Security.evtx sample log extract'],
  lessonsLearned: ['Importance of correlating 4625 bursts with 4624 successes.'],
  remediation: ['Enforce account lockout thresholds and restrict RDP/SMB exposure.'],
  mitreAttack: ['T1110 - Brute Force'],
}
```

As soon as `labs.entries` has one or more items, the Labs section automatically switches from the preparation empty state to expandable technical articles with search and category filtering.

---

## 8. Updating Skills

Open `src/content/siteContent.ts` and edit the `skills` array. Each skill uses an honest stage label (`'Foundational Knowledge'`, `'Project Experience'`, `'Training Completed'`, or `'Currently Learning'`) instead of arbitrary percentages. Planned or unstarted training modules belong in `trainingProgram.modules`, kept separate from actual project skills.

---

## 9. Changing Contact & Social Links

Open `src/content/siteContent.ts` and update `personal.email`, `personal.emailSubject`, `personal.emailBody`, `personal.phoneDisplay`, `personal.phoneTel`, `personal.whatsappNumber`, `personal.whatsappDefaultMessage`, `personal.linkedinUrl`, `personal.githubUrl`, or `personal.existingPortfolioUrl`. Also update `githubShowcase.repositories` if you add new public repositories.

---

## 10. Updating Your Google Drive Resume

1. Upload your updated PDF to Google Drive and set sharing permissions to **Anyone with the link → Viewer**.
2. Copy the Google Drive file ID and update the `resume` object in `src/content/siteContent.ts`:

```ts
resume: {
  enabled: true,
  driveFileId: '1DVQCkrv3jGgn3Xs8Y7VYZGTzELWBBtKr',
  viewUrl:
    'https://drive.google.com/file/d/1DVQCkrv3jGgn3Xs8Y7VYZGTzELWBBtKr/view?usp=sharing',
  downloadUrl:
    'https://drive.google.com/uc?export=download&id=1DVQCkrv3jGgn3Xs8Y7VYZGTzELWBBtKr',
  printUrl:
    'https://drive.google.com/file/d/1DVQCkrv3jGgn3Xs8Y7VYZGTzELWBBtKr/view?usp=sharing',
  fileName: 'Mohammad-Safwan-Ainarkar-Resume.pdf',
  // ...
}
```

3. No local `/resume.pdf` file, `window.print()`, or cross-origin `HEAD` check is used. All links open safely with `target="_blank" rel="noopener noreferrer"`.

---

## 11. Setting Up EmailJS Contact Form Delivery

> **Security Reminder**: Vite exposes all variables prefixed with `VITE_` in the compiled client-side JavaScript bundle. **Never** put your Gmail password, private mail-provider API keys, or secret tokens in `.env.local` or `src/config/emailConfig.ts`. Only EmailJS's public Service ID, Template ID, and Public Key belong in `VITE_` variables.

Follow these 10 steps to activate the contact form:

1. **Create an EmailJS Account**: Sign up at [https://www.emailjs.com/](https://www.emailjs.com/).
2. **Connect Your Email Service**: Under **Email Services**, connect your email provider (e.g., Gmail for `msafwanainarkar3@gmail.com`) and note the **Service ID**.
3. **Test the Connected Email Service**: Use EmailJS's built-in service test to verify your provider connection delivers a test message.
4. **Create the Email Template**: Under **Email Templates**, create a new template using these exact variable names:
   - Subject: `Portfolio Contact: {{subject}}`
   - Body variables: `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
5. **Fix the Recipient Address**: In the EmailJS template **To Email** field, hardcode `msafwanainarkar3@gmail.com`. Do **not** bind the To field to any `{{to_email}}` user variable.
6. **Configure Reply-To**: Set the template **Reply To** field to `{{from_email}}` so replying goes directly to the visitor.
7. **Copy Credentials**: Collect your **Service ID**, **Template ID**, and **Public Key** (from Account -> General).
8. **Configure Domain Allowlist (Origin Restrictions)**: In EmailJS Security settings, restrict allowed origins to `https://mohammad-safwan-v90.github.io` (and `http://localhost:3000` only while testing locally).
9. **Enable Rate Limiting & Optional CAPTCHA**: Enable EmailJS request rate limiting in your dashboard. Optionally enable Google reCAPTCHA v2 in your EmailJS template and set `VITE_RECAPTCHA_SITE_KEY` if you add a reCAPTCHA widget later (client-side honeypot and 60-second throttling are already active in `src/components/ContactForm.tsx`).
10. **Configure Build Environment**:
    - Locally: copy `.env.example` to `.env.local` (which is ignored by Git) and fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`.
    - For GitHub Actions / GitHub Pages: add those three `VITE_EMAILJS_*` values as repository variables/secrets and pass them into the build step.

---

## 12. Updating the Printable A4 Profile Summary

The **Print My Profile Summary** feature opens a self-contained A4 document window (`src/utils/printableSummaryWindow.ts`) and also supports direct browser printing (`src/components/PrintableProfileSummary.tsx`). Both read automatically from `src/content/siteContent.ts` so there is no duplicated personal data to maintain separately:

- **Identity, Photo & Public Contact**: Automatically read from `personal` (`fullName`, `location`, `availability`, `email`, `linkedinUrl`, `githubUrl`, `existingPortfolioUrl`, `profileImageUrl`).
- **Role Subtitle, Summary & "What I Do"**: Edit `profileSummary` in `src/content/siteContent.ts`. Keep each item's `stage` (`'Project Experience' | 'Training Completed' | 'Ongoing Training' | 'Scheduled Training' | 'Planned Lab'`) accurate.
- **Featured Projects**: Automatically displays projects with `featured: true` from `projects`.
- **Technical Skills, Experience, Training & Education**: Automatically read from `skills`, `experience`, `trainingProgram`, and `education`.

All dynamic strings are HTML-escaped before building the standalone printable HTML document, and print-only CSS hides the popup toolbar and controls during printing.
