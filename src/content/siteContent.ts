import { SiteContent } from '../types/portfolio';

/**
 * CENTRALIZED PORTFOLIO CONTENT CONFIGURATION
 * -----------------------------------------------------------------------------
 * Edit this file to update personal information, projects, screenshots,
 * certifications, labs, skills, or resume availability without modifying UI
 * components. See UPDATE_GUIDE.md for step-by-step instructions.
 */
export const siteContent: SiteContent = {
  seo: {
    title: 'Mohammad Safwan Ainarkar — Aspiring SOC Analyst',
    description:
      'Cybersecurity portfolio of Mohammad Safwan Shaukat Ainarkar, BSc Computer Science graduate and Internmo Cybersecurity Intern focused on SOC operations and threat detection.',
    siteName: 'Mohammad Safwan Ainarkar',
    canonicalDomain: 'https://mohammad-safwan-v90.github.io/',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'labs', label: 'Labs' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  personal: {
    fullName: 'Mohammad Safwan Shaukat Ainarkar',
    shortName: 'Safwan Ainarkar',
    monogram: 'SA',
    headline: 'Aspiring SOC Analyst',
    supportingLine:
      'Cybersecurity Intern · Defensive Security · Threat Detection · Networking · Linux',
    location: 'Dapoli, Ratnagiri, Maharashtra, India',
    availability: 'Open to relocation',
    email: 'msafwanainarkar3@gmail.com',
    emailSubject: 'Professional Inquiry — Portfolio Contact',
    emailBody:
      'Hello Safwan,\n\nI visited your cybersecurity portfolio and would like to connect with you.\n\nRegards,',
    phoneDisplay: '+91 96237 52650',
    phoneTel: '+919623752650',
    whatsappNumber: '919623752650',
    whatsappDefaultMessage:
      'Hello Safwan, I visited your cybersecurity portfolio and would like to connect with you regarding a professional opportunity.',
    linkedinUrl: 'https://www.linkedin.com/in/safwanainarkar/',
    githubUrl: 'https://github.com/mohammad-safwan-v90',
    existingPortfolioUrl: 'https://mohammad-safwan-v90.github.io/',
    // Genuine uploaded portrait stored in public/assets/aistudio for reliable offline & GitHub Pages loading
    profileImageUrl: './assets/aistudio/IMG_20260712_195526.jpg_ce802056.jpeg',
    // Google Drive inline thumbnail fallback derived from the shared file ID
    profileImageFallbackUrl:
      'https://drive.google.com/thumbnail?id=11_okEiLd_BSd3ijS7GQAGTFrj2eHhSlA&sz=w1000',
    profileImageDriveId: '11_okEiLd_BSd3ijS7GQAGTFrj2eHhSlA',
    profileImageDriveShareUrl:
      'https://drive.google.com/file/d/11_okEiLd_BSd3ijS7GQAGTFrj2eHhSlA/view?usp=sharing',
    profileImageAlt: 'Portrait photograph of Mohammad Safwan Shaukat Ainarkar',
    targetRoles: [
      'SOC Analyst L1',
      'Junior SOC Analyst',
      'Security Operations',
      'Threat Detection',
      'Incident Response',
      'Blue Team Security',
    ],
  },

  hero: {
    intro:
      'Computer Science graduate building practical cybersecurity experience through defensive security projects, technical training and authorised security labs.',
    highlights: [
      {
        label: 'Education',
        value: 'BSc Computer Science',
        detail: 'Graduate (July 2026)',
      },
      {
        label: 'Internship',
        value: 'Cybersecurity Intern',
        detail: 'at Internmo (Nov 2026 – Present)',
      },
      {
        label: 'Location',
        value: 'Maharashtra, India',
        detail: 'Dapoli, Ratnagiri',
      },
      {
        label: 'Mobility',
        value: 'Open to Relocation',
        detail: 'Ready for SOC & Blue Team roles',
      },
    ],
  },

  about: {
    heading: 'Building Defensive Security Foundations',
    paragraphs: [
      'I am a Bachelor of Science in Computer Science graduate from I.C.S. College of Arts, Commerce & Science (University of Mumbai, July 2026) preparing for an entry-level career in Security Operations and Blue Team defense.',
      'Through my project-based Cybersecurity Internship at Internmo and structured technical training at WebAsha Technologies, I have focused on turning networking, Python, Linux, and Windows foundations into practical defensive security work.',
      'At WebAsha Technologies, I completed RHCSA Linux Administration training on 14 September 2026 (certification exam pending), begin CCNA Networking training on 7 December 2026, and plan to progress to RHCE Linux Administration, AWS Fundamentals, and formal Python training thereafter — alongside building my Ransomware Detection and Response System (RDRS) and Active Directory Red Team Simulation Lab.',
    ],
    careerObjective:
      'To join a Security Operations Center as a SOC Analyst L1 or Junior SOC Analyst where I can apply my Python, networking, Linux, and defensive detection foundations to alert triage, threat investigation, and incident response under experienced security mentors.',
    focusAreas: [
      'Security Operations (SOC L1)',
      'Threat Detection',
      'Incident Response',
      'Networking & TCP/IP',
      'Linux & Windows Administration',
      'Identity & Active Directory Security',
    ],
  },

  projects: [
    {
      id: 'rdrs',
      title: 'RDRS — Ransomware Detection and Response System',
      shortTitle: 'RDRS',
      subtitle: 'Real-time file-system behavioural monitoring and alert generation tool',
      classification: 'Defensive Security',
      status: 'completed',
      statusLabel: 'Completed Project',
      category: 'defensive-security',
      featured: true,
      contextNote: 'Completed within the Internmo Cybersecurity Internship',
      technologies: [
        'Python',
        'Watchdog',
        'SHA-256',
        'Shannon Entropy',
        'SQLite',
        'REST API',
        'TypeScript',
        'HTML/CSS',
      ],
      description:
        'A defensive cybersecurity project that monitors file-system activity in real time, checks SHA-256 file integrity, evaluates Shannon entropy to flag high-randomness writes, calculates threat scores, records security alerts and incidents, and exports CSV, JSON, and HTML investigation reports.',
      highlights: [
        'Real-time file-system monitoring via Python Watchdog daemon',
        'SHA-256 integrity verification and Shannon entropy analysis',
        'Threat scoring, security alert creation, and incident grouping',
        'Simulated containment/quarantine evidence and CSV, JSON, and HTML exports',
      ],
      metrics: [
        {
          label: 'Automated Test Suite',
          value: '60 passed, 1 skipped',
          context: 'Unit & integration tests verified (not live ransomware incidents)',
        },
        {
          label: 'Simulation Threat Score',
          value: '90 / 100 (Critical)',
          context: 'Score generated during a controlled simulation (not detection accuracy)',
        },
        {
          label: 'Simulation Scope',
          value: '15 affected files',
          context: 'Controlled test batch used during simulation verification',
        },
        {
          label: 'Verified Bugfix Commit',
          value: '87cf8f9',
          context: 'Temporary simulation-state tracking to prevent duplicate alerts',
        },
      ],
      // Add verified screenshot objects here when ready, e.g. { src: '/screenshots/rdrs-dashboard.png', alt: '...', caption: '...' }
      screenshots: [],
      repositoryUrl:
        'https://github.com/mohammad-safwan-v90/RDRS-Ransomware-Detection-Response-System',
      demoUrl: 'https://rdrs-ransomware-detection-response-system.onrender.com',
      demoNote:
        'Hosted on Render free tier; availability depends on Render instance wake-up state.',
      diagramType: 'rdrs-pipeline',
      caseStudy: {
        problemStatement:
          'Ransomware rapidly encrypts or renames files across local directories before manual inspection can intervene. The objective of RDRS was to build a lightweight, observable defensive prototype capable of detecting ransomware-like file-system patterns early and structuring alerts for analyst review.',
        objectives: [
          'Monitor designated directories continuously for rapid file creation, modification, renaming, and extension changes.',
          'Compute SHA-256 digests to track file integrity changes across events.',
          'Measure Shannon entropy on modified files to identify high-entropy encryption-like payloads.',
          'Aggregate behavioural indicators into a transparent threat score and persist alerts and incidents in SQLite.',
          'Provide a web monitoring interface, controlled simulation trigger, and CSV/JSON/HTML report exports.',
        ],
        architecture:
          'RDRS pairs a Python backend (Watchdog file-system observer, entropy/hash analysis engine, threat-scoring module, SQLite persistence, and REST API) with a TypeScript and HTML/CSS monitoring dashboard. Simulated containment and quarantine evidence records are stored locally for review.',
        implementation: [
          'Implemented real-time directory event hooks using Python Watchdog.',
          'Built SHA-256 hashing and Shannon entropy calculation utilities to evaluate suspicious file mutations.',
          'Designed SQLite schemas for file events, alerts, incident records, and quarantine evidence logs.',
          'Exposed REST API endpoints for monitoring state, controlled attack simulation, and report downloads (CSV, JSON, HTML).',
          'Developed a TypeScript + HTML/CSS frontend to inspect alerts, threat scores, and incident timelines.',
        ],
        methodology: [
          'Track rapid bursts of file modifications and suspicious extension mutations within monitored paths.',
          'Compare current vs baseline SHA-256 hashes to confirm content alteration.',
          'Calculate Shannon entropy (0–8 bits/byte scale) to flag sudden spikes characteristic of encrypted or packed content.',
          'Combine behavioural signals into a weighted threat score and escalate threshold breaches into structured security incidents.',
        ],
        engineeringChallenges: [
          'Duplicate alert generation occurred between the REST API simulation trigger and the background Watchdog daemon observing the same simulated file writes.',
          'Resolved in recorded commit 87cf8f9 by introducing temporary simulation-state tracking so simulated bursts are attributed cleanly without double-counting alerts.',
        ],
        testingEvidence: [
          'Automated test suite result: 60 tests passed, 1 skipped.',
          'Controlled simulation run recorded a Critical threat score of 90/100 across 15 simulated affected files.',
          'Verified alert deduplication behaviour after commit 87cf8f9.',
        ],
        results: [
          'Delivered a complete end-to-end defensive monitoring prototype within the Internmo Cybersecurity Internship.',
          'Demonstrated structured alert generation, incident documentation, and multi-format reporting (CSV, JSON, HTML).',
        ],
        limitations: [
          'Prototype built for controlled lab and educational environments — does not perform kernel-level endpoint isolation or production ransomware prevention.',
          'Simulated quarantine actions log containment evidence rather than acting as an enterprise EDR driver.',
        ],
        futureImprovements: [
          'Add configurable YARA-style rule matching and process-owner attribution.',
          'Integrate Windows Event Log / Sysmon telemetry correlation in an isolated testbed.',
          'Add role-based analyst triage notes and automated alert-suppression allowlists.',
        ],
      },
    },
    {
      id: 'nexora-systems',
      title: 'Nexora Systems — Active Directory Red Team Simulation Lab',
      shortTitle: 'Nexora Systems',
      subtitle:
        'Ongoing isolated AD security lab and React/TypeScript companion documentation workspace',
      classification: 'Offensive Security — Active Directory Red Team Simulation Lab',
      status: 'in-progress',
      statusLabel: 'In Progress',
      category: 'offensive-security',
      featured: true,
      contextNote: 'Assigned 20 Nov 2026 · Target deadline 1 Feb 2027 · Proposed domain: nexora.local',
      technologies: [
        'Active Directory',
        'Kerberos',
        'MITRE ATT&CK',
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Lucide React',
        'Motion',
      ],
      description:
        'An ongoing isolated Active Directory security simulation lab (proposed domain: nexora.local) designed to study identity security, Kerberos, ACL misconfigurations, evidence collection, and defensive remediation. Paired with a React + TypeScript companion web app for lab planning and documentation.',
      highlights: [
        'Three planned assessment scenarios: Credential Exposure, Kerberoasting, and AD ACL Abuse',
        'Companion application built with React, TypeScript, Vite, Tailwind CSS, Lucide React, and Motion',
        'Covers AD lab design, MITRE ATT&CK mapping, evidence/findings registers, and reset checklists',
        'Clearly separates companion planning UI (implemented) from AD attack execution (planned)',
      ],
      metrics: [
        {
          label: 'Project Status',
          value: 'In Progress',
          context: 'Assigned 20 Nov 2026 · Target deadline 1 Feb 2027',
        },
        {
          label: 'Proposed Domain',
          value: 'nexora.local',
          context: 'Planned isolated Active Directory testbed',
        },
        {
          label: 'Assessment Scenarios',
          value: '3 Planned',
          context: 'Planned only — not yet executed or verified in live lab VMs',
        },
        {
          label: 'Companion App',
          value: '17 Routes (Recorded)',
          context: 'Documentation & planning UI (subject to current source verification)',
        },
      ],
      screenshots: [],
      diagramType: 'nexora-topology',
      caseStudy: {
        assignedDate: '20 November 2026',
        targetDeadline: '1 February 2027',
        labDomain: 'nexora.local',
        problemStatement:
          'Active Directory remains a primary target in enterprise intrusions due to service-account misconfigurations, credential exposure, and overly permissive Access Control Lists (ACLs). This ongoing project establishes an authorised, isolated simulation lab to study those weaknesses and document actionable Blue Team remediations.',
        objectives: [
          'Design and deploy an isolated Active Directory lab environment under the proposed domain nexora.local.',
          'Plan and document three controlled assessment scenarios: Credential Exposure, Kerberoasting, and Active Directory ACL Abuse.',
          'Map planned techniques to MITRE ATT&CK and maintain structured evidence, findings, and reset checklists.',
          'Document concrete defensive remediation steps and detection opportunities for each identity weakness.',
        ],
        architecture:
          'The project consists of two distinct components: (1) an isolated virtualised Active Directory lab (Domain Controller, DNS, users/groups, service accounts, and workstation) and (2) a React + TypeScript companion application serving strictly as a documentation, lab-planning, and evidence-management interface.',
        companionNote:
          'Important distinction: The React/TypeScript companion application is a documentation and project-management interface, NOT an automated Active Directory attack-testing engine. Previously recorded companion navigation covered 17 destinations (subject to checking against its current source).',
        companionFeatures: [
          'Dashboard & Timeline',
          'Lab Architecture & Setup',
          'Active Directory Design',
          'Attack-Path Documentation',
          'Evidence Register & Findings Register',
          'Testing and Reset Checklist',
          'MITRE ATT&CK Mapping & Report Planning',
        ],
        scenarios: [
          {
            code: 'Scenario A',
            title: 'Credential Exposure',
            status: 'planned',
            summary:
              'Planned assessment studying insecure credential storage or exposure paths within the isolated nexora.local environment and corresponding hardening controls.',
          },
          {
            code: 'Scenario B',
            title: 'Kerberoasting',
            status: 'planned',
            summary:
              'Planned assessment examining Service Principal Name (SPN) accounts, TGS ticket exposure, and mitigation via strong service passwords or gMSA.',
          },
          {
            code: 'Scenario C',
            title: 'Active Directory ACL Abuse',
            status: 'planned',
            summary:
              'Planned assessment inspecting risky discretionary ACL permissions on directory objects and how least-privilege delegation remediates privilege escalation.',
          },
        ],
        studyAreas: [
          'Active Directory',
          'Domain Controllers',
          'DNS',
          'Users and Groups',
          'Privileged Permissions',
          'Kerberos',
          'Service Accounts',
          'Access Control Lists (ACLs)',
          'Identity Security',
          'MITRE ATT&CK',
          'Evidence Collection',
          'Remediation',
        ],
        implementation: [
          'Built the companion planning and documentation web interface using React, TypeScript, Vite, Tailwind CSS, Lucide React, and Motion.',
          'Defined the proposed nexora.local domain structure, attack-path documentation templates, evidence/findings registers, and reset checklists.',
          'Active Directory VM deployment and controlled scenario execution remain ongoing toward the 1 February 2027 deadline.',
        ],
        methodology: [
          'Maintain strict separation between companion documentation tooling and the isolated lab network.',
          'Track every activity distinctly as Planned, Implemented (Companion App), Tested, or Verified.',
          'Pair each offensive lab scenario with MITRE ATT&CK references, evidence logs, and defensive remediation.',
        ],
        engineeringChallenges: [
          'Designing repeatable VM lab snapshots and reset checklists so directory state stays clean between scenario tests.',
          'Maintaining clear documentation boundaries between planning artifacts and verified lab execution results.',
        ],
        testingEvidence: [
          'Companion web application structure and planning views implemented.',
          'Live Active Directory attack-path execution and verification have NOT yet been completed and are scheduled within the active lab timeline.',
        ],
        results: [
          'Structured lab blueprint and documentation companion created to guide disciplined execution, evidence tracking, and final reporting.',
        ],
        limitations: [
          'All three attack paths (Credential Exposure, Kerberoasting, AD ACL Abuse) are currently planned scenarios — no live exploitation results are claimed yet.',
        ],
        futureImprovements: [
          'Complete isolated VM provisioning for nexora.local Domain Controller and target workstation.',
          'Execute, document, and verify each planned scenario with timestamped evidence and defensive detection notes.',
        ],
      },
    },
    {
      id: 'bank-management-system',
      title: 'Bank Management System',
      shortTitle: 'Bank Management',
      subtitle: 'Core Java banking application for account and transaction handling',
      classification: 'Software Development',
      status: 'completed',
      statusLabel: 'Completed',
      category: 'development',
      featured: false,
      technologies: ['Java'],
      description:
        'A Java banking application built to practice structured object-oriented workflows for account management, deposits, withdrawals, and transaction handling.',
      highlights: [
        'Account creation and balance management',
        'Deposit and withdrawal workflows',
        'Structured transaction handling logic',
      ],
      metrics: [
        {
          label: 'Primary Language',
          value: 'Java',
          context: 'Academic / foundational software development project',
        },
      ],
      screenshots: [],
      caseStudy: {
        problemStatement:
          'Practice structured Java programming and state validation by modelling core banking account workflows.',
        objectives: [
          'Implement account management records and balance updates.',
          'Handle deposit, withdrawal, and basic transaction validation workflows cleanly.',
        ],
        architecture:
          'Modular Java classes separating account models and transaction operations (implementation UI details are kept strictly to documented functionality).',
        implementation: [
          'Implemented core account management, deposit, withdrawal, and transaction-handling routines in Java.',
        ],
        methodology: [
          'Applied input validation for balance operations and structured object-oriented design.',
        ],
        engineeringChallenges: [
          'Ensuring invalid withdrawal amounts and inconsistent state transitions are rejected cleanly.',
        ],
        testingEvidence: ['Documented functional workflows for account operations.'],
        results: ['Completed foundational Java project demonstrating core OOP and transaction logic.'],
        limitations: ['Academic development project; not intended for financial production deployment.'],
        futureImprovements: [
          'Add persistent database storage and comprehensive unit tests if expanded later.',
        ],
      },
    },
    {
      id: 'ink-never-rests',
      title: 'INK NEVER RESTS',
      shortTitle: 'INK NEVER RESTS',
      subtitle: 'Narrative-driven horror game built with Godot Engine and published on itch.io',
      classification: 'Game Development',
      status: 'completed',
      statusLabel: 'Published on itch.io',
      category: 'game-development',
      featured: false,
      technologies: ['Godot Engine', 'GDScript'],
      description:
        'An independently developed narrative-driven horror game created with Godot Engine and GDScript, focused on atmosphere, interactive pacing, and original storytelling, and published on itch.io.',
      highlights: [
        'Independently designed and programmed in Godot Engine using GDScript',
        'Original narrative-driven horror storyline and atmospheric pacing',
        'Packaged and published independently on itch.io',
      ],
      metrics: [
        {
          label: 'Engine',
          value: 'Godot / GDScript',
          context: 'Independent game development project',
        },
        {
          label: 'Distribution',
          value: 'itch.io',
          context: 'Published independently',
        },
      ],
      screenshots: [],
      caseStudy: {
        problemStatement:
          'Design, script, and ship a complete atmospheric narrative-driven horror experience independently from concept to public release.',
        objectives: [
          'Build interactive scenes, event triggers, and narrative progression in Godot Engine.',
          'Deliver a complete playable build suitable for public distribution on itch.io.',
        ],
        architecture:
          'Scene-based Godot Engine architecture driven by GDScript state management and event scripting.',
        implementation: [
          'Authored game logic, scene transitions, and narrative event scripts in GDScript.',
          'Exported and published the finished release on itch.io.',
        ],
        methodology: [
          'Iterative scene testing to balance atmospheric pacing, player guidance, and narrative flow.',
        ],
        engineeringChallenges: [
          'Coordinating audio/visual cues and scene state transitions reliably across playable sequences.',
        ],
        testingEvidence: ['Playtested end-to-end build prior to publishing on itch.io.'],
        results: ['Successfully shipped an independent playable game release on itch.io.'],
        limitations: ['Independent creative project outside the core cybersecurity track.'],
        futureImprovements: [
          'Add direct verified itch.io project URL in siteContent.ts once linked.',
        ],
      },
    },
  ],

  skills: [
    {
      id: 'networking',
      title: 'Networking',
      summary: 'Core protocol and addressing foundations for traffic inspection and SOC triage.',
      items: [
        { name: 'TCP/IP Fundamentals', stage: 'Foundational Knowledge' },
        { name: 'DNS', stage: 'Foundational Knowledge' },
        { name: 'DHCP', stage: 'Foundational Knowledge' },
      ],
    },
    {
      id: 'operating-systems',
      title: 'Operating Systems',
      summary: 'Host-level administration and command-line fluency across Windows and Linux.',
      items: [
        { name: 'Windows', stage: 'Foundational Knowledge' },
        { name: 'Linux (RHCSA Training — Exam Pending)', stage: 'Training Completed' },
        { name: 'Linux Command Line', stage: 'Training Completed' },
      ],
    },
    {
      id: 'defensive-security',
      title: 'Defensive Security',
      summary: 'Detection engineering concepts applied directly in RDRS and defensive study.',
      items: [
        { name: 'File-system Monitoring', stage: 'Project Experience' },
        { name: 'SHA-256 Integrity Verification', stage: 'Project Experience' },
        { name: 'Shannon Entropy Analysis', stage: 'Project Experience' },
        { name: 'Threat Detection Concepts', stage: 'Project Experience' },
        { name: 'Security Alert Generation', stage: 'Project Experience' },
      ],
    },
    {
      id: 'programming-tools',
      title: 'Programming & Tools',
      summary: 'Scripting, telemetry storage, network inspection, and version control.',
      items: [
        { name: 'Python', stage: 'Project Experience' },
        { name: 'Java', stage: 'Project Experience' },
        { name: 'SQLite', stage: 'Project Experience' },
        { name: 'Watchdog', stage: 'Project Experience' },
        { name: 'Git & GitHub', stage: 'Project Experience' },
        { name: 'Wireshark', stage: 'Foundational Knowledge' },
        { name: 'Nmap', stage: 'Foundational Knowledge' },
      ],
    },
    {
      id: 'web-development',
      title: 'Web & Development',
      summary: 'Frontend engineering used to build security dashboards and lab companions.',
      items: [
        { name: 'React', stage: 'Project Experience' },
        { name: 'TypeScript', stage: 'Project Experience' },
        { name: 'HTML', stage: 'Project Experience' },
        { name: 'CSS', stage: 'Project Experience' },
      ],
    },
  ],

  experience: [
    {
      id: 'internmo-internship',
      role: 'Cybersecurity Intern',
      organization: 'Internmo',
      periodDisplay: 'Nov 2026 – Present',
      officialDates: '1 November 2026 – 1 February 2027 (3-month project-based internship)',
      status: 'ongoing',
      statusLabel: 'Ongoing Internship',
      nature: 'Three-month project-based internship',
      description:
        'Selected for a project-based cybersecurity internship focused on practical assignments, technical development, and mentorship.',
      highlights: [
        'Completed RDRS — Ransomware Detection and Response System as the primary defensive security project.',
        'Applied Python, Watchdog, SHA-256 hashing, Shannon entropy analysis, SQLite, and REST APIs in a controlled detection workflow.',
        'Focused on structured engineering, automated testing (60 passed, 1 skipped), and clear technical documentation.',
      ],
      associatedProjectId: 'rdrs',
    },
    {
      id: 'webasha-training',
      role: 'IT & Cybersecurity Trainee',
      organization: 'WebAsha Technologies',
      periodDisplay: 'July 2026 – Present',
      officialDates: 'Started July 2026 · Module-by-module training track',
      status: 'ongoing',
      statusLabel: 'Structured Training Track',
      nature: 'Structured multi-domain technical training',
      description:
        'Multi-domain infrastructure and security training at WebAsha Technologies, tracked individually per module to distinguish completed coursework, scheduled training, and modules not yet started.',
      highlights: [
        'RHCSA Linux Administration — Training completed 14 September 2026 (RHCSA certification exam not yet taken)',
        'CCNA Networking — Starting 7 December 2026 (switches to In Progress once start date arrives)',
        'RHCE Linux Administration — Not Started',
        'AWS Fundamentals — Not Started',
        'Python (WebAsha module) — Not Started (distinct from project Python experience)',
      ],
      disclaimer:
        'Training completion does not claim vendor certification. No CCNA, RHCSA, or RHCE certification exams have been passed or claimed.',
    },
  ],

  labs: {
    heading: 'Security Labs & Technical Write-Ups',
    subheading:
      'Structured practical investigations and SOC scenario write-ups will be published here as each lab is completed and verified.',
    emptyStateTitle: 'Investigation Write-Ups In Preparation',
    emptyStateDescription:
      'No fabricated lab reports are displayed here. Verified hands-on write-ups — including environment setup, tools used, observations, evidence, MITRE ATT&CK mappings, and remediation — will be added to siteContent.ts as each authorised lab is completed.',
    plannedCategories: [
      'Windows Event Log Analysis',
      'Linux Log Investigation',
      'Phishing Email Analysis',
      'Network Traffic Analysis',
      'SIEM Alert Investigation',
      'Brute-force Detection',
      'Incident Response',
      'Active Directory Security',
    ],
    // Add verified SecurityLabEntry objects here as investigations are completed.
    entries: [],
  },

  education: [
    {
      id: 'bsc-cs',
      degree: 'Bachelor of Science in Computer Science',
      college: 'I.C.S. College of Arts, Commerce & Science',
      university: 'University of Mumbai',
      graduationDate: 'July 2026',
      location: 'Ratnagiri, Maharashtra, India',
      academicScore: '',
      showScore: false,
      notes:
        'Completed undergraduate computer science studies covering programming, databases, operating systems, and computer networking.',
    },
  ],

  certifications: [
    {
      id: 'iit-bombay-kotlin',
      title: 'Android App Using Kotlin Training',
      organization: 'Spoken Tutorial Project, IIT Bombay',
      category: 'Application Development Training',
      status: 'completed',
      statusLabel: 'Completed',
      dateLabel: 'Completion: 8 July 2025',
      score: '97.50%',
      credits: 2,
      details: ['Score: 97.50%', 'Credits: 2'],
      driveFileId: '1L-_23WjFI1UPFm_t2WIkYpUmOQt0H4WF',
      certificateUrl:
        'https://drive.google.com/file/d/1L-_23WjFI1UPFm_t2WIkYpUmOQt0H4WF/view?usp=sharing',
      downloadUrl:
        'https://drive.google.com/uc?export=download&id=1L-_23WjFI1UPFm_t2WIkYpUmOQt0H4WF',
    },
    {
      id: 'excelr-git-github',
      title: 'Git & GitHub — 30 Hours Live Training',
      organization: 'ExcelR EdTech Pvt. Ltd.',
      category: 'Version Control & Collaboration Training',
      status: 'completed',
      statusLabel: 'Completed',
      dateLabel: 'Certificate date: 4 September 2026',
      trainingPeriod: '17 August – 4 September 2026',
      details: [
        '30 hours live instructor-led training in Git workflows and GitHub collaboration',
      ],
      driveFileId: '1CzYI8eMk10Yl3T1KwR4fbXRCNa9A3X9d',
      certificateUrl:
        'https://drive.google.com/file/d/1CzYI8eMk10Yl3T1KwR4fbXRCNa9A3X9d/view?usp=sharing',
      downloadUrl:
        'https://drive.google.com/uc?export=download&id=1CzYI8eMk10Yl3T1KwR4fbXRCNa9A3X9d',
    },
  ],

  trainingProgram: {
    organization: 'WebAsha Technologies',
    programTitle: 'Multi-Domain IT & Cybersecurity Training',
    overviewNote:
      'Subject-by-subject training record at WebAsha Technologies, kept separate from genuinely earned certificates and actual project experience.',
    certificationDisclaimer:
      'RHCSA Linux Administration training was completed on 14 September 2026, and the RHCSA certification exam has not yet been taken. Do not interpret completed training as RHCSA, CCNA, or RHCE certification.',
    modules: [
      {
        id: 'webasha-rhcsa',
        subject: 'RHCSA Linux Administration',
        organization: 'WebAsha Technologies',
        status: 'training-completed-exam-pending',
        completedDate: '14 September 2026',
        examStatus: 'Not yet taken',
        notes: 'Training completed; RHCSA certification exam pending.',
      },
      {
        id: 'webasha-ccna',
        subject: 'CCNA Networking',
        organization: 'WebAsha Technologies',
        status: 'scheduled',
        startDate: '2026-12-07',
        startDateLabel: '7 December 2026',
        notes: 'Scheduled training track; updates automatically to In Progress on 7 December 2026.',
      },
      {
        id: 'webasha-rhce',
        subject: 'RHCE Linux Administration',
        organization: 'WebAsha Technologies',
        status: 'not-started',
      },
      {
        id: 'webasha-aws',
        subject: 'AWS Fundamentals',
        organization: 'WebAsha Technologies',
        status: 'not-started',
      },
      {
        id: 'webasha-python',
        subject: 'Python',
        organization: 'WebAsha Technologies',
        status: 'not-started',
        notes: 'Formal WebAsha module not started (separate from Python project experience in RDRS).',
      },
    ],
  },

  githubShowcase: {
    heading: 'Source Code & Repositories',
    description:
      'Verified links to my GitHub profile, published portfolio site, and public project repositories. No artificial commit graphs or synthetic repository statistics are shown.',
    repositories: [
      {
        id: 'repo-rdrs',
        name: 'RDRS-Ransomware-Detection-Response-System',
        description:
          'Python + Watchdog ransomware behaviour detection prototype featuring SHA-256 verification, Shannon entropy scoring, SQLite alerts, and CSV/JSON/HTML exports.',
        url: 'https://github.com/mohammad-safwan-v90/RDRS-Ransomware-Detection-Response-System',
        primaryLanguage: 'Python / TypeScript',
        relatedProjectId: 'rdrs',
      },
      {
        id: 'repo-profile',
        name: 'mohammad-safwan-v90 (GitHub Profile)',
        description:
          'Public GitHub profile hosting cybersecurity learning projects, development repositories, and source code.',
        url: 'https://github.com/mohammad-safwan-v90',
        primaryLanguage: 'Public Profile',
      },
      {
        id: 'repo-portfolio-v1',
        name: 'mohammad-safwan-v90.github.io',
        description: 'Existing personal portfolio domain hosted via GitHub Pages.',
        url: 'https://mohammad-safwan-v90.github.io/',
        primaryLanguage: 'GitHub Pages',
      },
    ],
  },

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
    pendingTitle: 'Resume — Mohammad Safwan Shaukat Ainarkar',
    pendingMessage:
      'View the PDF in Google Drive, print directly from Google Drive’s PDF viewer, or download a copy.',
    printInstruction:
      'Use the Print icon in the PDF viewer to print without downloading.',
    printUnavailableMessage:
      'If Google Drive printing is unavailable due to permissions or owner restrictions, please request a printable PDF copy directly via Email or WhatsApp.',
    unavailableMessage:
      'If Google Drive denies access or disables printing due to permissions or owner restrictions, ensure sharing is set to "Anyone with the link" (Viewer) or request a printable copy directly via Email or WhatsApp.',
  },

  profileSummary: {
    roleSubtitle: 'Aspiring SOC Analyst | Cybersecurity Intern',
    summary:
      'BSc Computer Science graduate (University of Mumbai, July 2026) focused on Security Operations and Blue Team defense. Building entry-level readiness through defensive cybersecurity project experience in Python, completed RHCSA Linux Administration training (14 September 2026, certification exam pending), foundational Windows and TCP/IP knowledge, and upcoming CCNA Networking training starting 7 December 2026.',
    whatIDo: [
      {
        statement: 'Build defensive cybersecurity projects (RDRS)',
        stage: 'Project Experience',
      },
      {
        statement: 'Develop file activity monitoring and integrity verification features',
        stage: 'Project Experience',
      },
      {
        statement: 'Work with SHA-256 hashing and Shannon entropy analysis',
        stage: 'Project Experience',
      },
      {
        statement: 'Explore threat detection and security alert generation',
        stage: 'Project Experience',
      },
      {
        statement: 'Completed RHCSA Linux Administration training (exam pending)',
        stage: 'Training Completed',
      },
      {
        statement: 'CCNA Networking training at WebAsha Technologies (starts 7 Dec 2026)',
        stage: 'Scheduled Training',
      },
      {
        statement: 'Document authorised security lab activities and AD scenarios',
        stage: 'Planned Lab',
      },
    ],
  },

  contact: {
    heading: "Let's Connect",
    subheading:
      'Open to entry-level SOC Analyst opportunities, cybersecurity internships, technical discussions and professional collaboration.',
    availabilityNote:
      'Direct communication channels only — messages open in your own WhatsApp, email, or phone application for you to review and send.',
  },
};
