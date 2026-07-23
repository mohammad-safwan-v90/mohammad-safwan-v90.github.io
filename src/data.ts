import { 
  StatCard, 
  EducationItem, 
  SkillItem, 
  LearningStage, 
  ProjectItem, 
  CertificationItem, 
  HireReason 
} from './types';

export const personalInfo = {
  name: 'Mohammad Safwan Shaukat Ainarkar',
  shortName: 'Mohammad Safwan Ainarkar',
  titles: [
    'Aspiring Cybersecurity Engineer',
    'Network Security Specialist',
    'Linux System Administrator',
    'SOC Analyst Trainee',
    'Python & Automation Developer'
  ],
  tagline: 'Cybersecurity | Linux Administration | Networking | Python | Cloud Security',
  location: 'Dapoli, Maharashtra, India',
  contact: {
    phone: '+91 96237 52650',
    whatsapp: 'https://wa.me/919623752650?text=Hello%20Mohammad%20Safwan%2C%0A%0AI%20came%20across%20your%20cybersecurity%20portfolio%20and%20would%20like%20to%20discuss%20a%20potential%20paid%20internship%20or%20entry-level%20cybersecurity%20opportunity%20with%20you.%0A%0ACompany%3A%0APosition%3A%0A%0APlease%20let%20me%20know%20a%20convenient%20time%20to%20connect.%0A%0AKind%20regards%2C',
    email: 'msafwanainarkar3@gmail.com',
    linkedin: 'https://www.linkedin.com/in/safwanainarkar/',
    github: 'https://github.com/mohammad-safwan-v90'
  },
  bio: 'My deep curiosity about how systems communicate and how they can be secured ignited my passion for technology. This curiosity led to my transition into cybersecurity, where I combine an analytical mindset with solid technical foundations. Currently pursuing a Bachelor of Science in Computer Science (graduating in 2026) and preparing to enroll in an M.Sc. in Cybersecurity, I am committed to continuous, rigorous self-study. My long-term goal is to become a high-impact Cybersecurity Engineer, defending enterprise systems from complex modern vectors and securing critical digital infrastructure.',
  openTo: [
    'L1 SOC Analyst Roles',
    'Blue Team Operations',
    'Linux System Administration',
    'Network Security Support',
    'Cloud Security Trainee',
    'Cybersecurity Paid Internship'
  ]
};

export const stats: StatCard[] = [
  { label: 'Projects Built', value: '3', suffix: '+', icon: 'FolderGit2' },
  { label: 'Courses Completed', value: '12', suffix: '+', icon: 'CheckCircle2' },
  { label: 'Learning Hours Logged', value: '500', suffix: '+', icon: 'Cpu' },
  { label: 'Certifications in Progress', value: '5', suffix: '+', icon: 'BrainCircuit' }
];

export const education: EducationItem[] = [
  {
    degree: 'Bachelor of Science in Computer Science (BSc CS)',
    institution: 'ICS College of Arts, Commerce & Science, Khed',
    university: 'Mumbai University',
    duration: '2023 – 2026',
    cgpa: '7.50',
    semester: 'Semester 5 Completed',
    pendingPaper: 'Final Semester Cloud Computing & Security papers'
  }
];

export const skills: SkillItem[] = [
  // Networking
  { name: 'CCNA', category: 'Networking', levelPercent: 80 },
  { name: 'TCP/IP', category: 'Networking', levelPercent: 85 },
  { name: 'VLAN', category: 'Networking', levelPercent: 80 },
  { name: 'Routing', category: 'Networking', levelPercent: 80 },
  { name: 'Switching', category: 'Networking', levelPercent: 75 },
  { name: 'DNS', category: 'Networking', levelPercent: 80 },
  { name: 'DHCP', category: 'Networking', levelPercent: 80 },
  { name: 'Subnetting', category: 'Networking', levelPercent: 90 },

  // Cybersecurity
  { name: 'SOC', category: 'Cybersecurity', levelPercent: 70 },
  { name: 'SIEM', category: 'Cybersecurity', levelPercent: 65 },
  { name: 'Wireshark', category: 'Cybersecurity', levelPercent: 75 },
  { name: 'OWASP', category: 'Cybersecurity', levelPercent: 70 },
  { name: 'Linux Security', category: 'Cybersecurity', levelPercent: 80 },
  { name: 'Vulnerability Assessment', category: 'Cybersecurity', levelPercent: 70 },

  // Programming
  { name: 'Python', category: 'Programming', levelPercent: 85 },
  { name: 'Java', category: 'Programming', levelPercent: 75 },
  { name: 'SQL', category: 'Programming', levelPercent: 75 },
  { name: 'Bash', category: 'Programming', levelPercent: 80 },

  // Cloud
  { name: 'AWS', category: 'Cloud', levelPercent: 75 },
  { name: 'IAM', category: 'Cloud', levelPercent: 80 },
  { name: 'EC2', category: 'Cloud', levelPercent: 85 },
  { name: 'S3', category: 'Cloud', levelPercent: 80 },
  { name: 'VPC', category: 'Cloud', levelPercent: 75 },

  // Tools
  { name: 'Git', category: 'Tools', levelPercent: 80 },
  { name: 'GitHub', category: 'Tools', levelPercent: 85 },
  { name: 'VS Code', category: 'Tools', levelPercent: 90 },
  { name: 'VMware', category: 'Tools', levelPercent: 85 },
  { name: 'VirtualBox', category: 'Tools', levelPercent: 80 },
  { name: 'Packet Tracer', category: 'Tools', levelPercent: 85 }
];

export const learningJourney: LearningStage[] = [
  {
    id: 'stage-1',
    year: 'Jan 2026',
    title: 'CCNA & Routing Fundamentals',
    subtitle: 'Cisco Networking Laboratory',
    details: 'Mastered IP addressing, VLAN segmentation, subnet configurations, and dynamic routing protocols (OSPF, RIP) using Packet Tracer.',
    status: 'completed'
  },
  {
    id: 'stage-2',
    year: 'Feb 2026',
    title: 'Linux Enterprise Administration',
    subtitle: 'Red Hat Enterprise Linux Systems',
    details: 'Acquired hands-on proficiency in secure shell operations, group policies, package managers, and server security configurations.',
    status: 'completed'
  },
  {
    id: 'stage-3',
    year: 'Mar - Apr 2026',
    title: 'System Automation with Bash & Ansible',
    subtitle: 'RHCE Practice Environment',
    details: 'Orchestrating system deployment, writing structured configuration files, and automating repetitive patch management routines.',
    status: 'active'
  },
  {
    id: 'stage-4',
    year: 'May 2026',
    title: 'Cloud Security and Infrastructure (AWS)',
    subtitle: 'AWS Solutions Architecture Training',
    details: 'Deploying highly-available cloud networks. Provisioning secure VPC tunnels, routing tables, and access control policies (IAM, S3, Security Groups).',
    status: 'active'
  },
  {
    id: 'stage-5',
    year: 'Jun 2026',
    title: 'Python for Security Engineering',
    subtitle: 'Automation & Scripting',
    details: 'Leveraging python to write customs socket scanners, automated file integrity validators, log filters, and packet manipulation hooks.',
    status: 'active'
  },
  {
    id: 'stage-6',
    year: 'Ongoing',
    title: 'Security Operations & SOC Analysis',
    subtitle: 'Blue Team Incident Response',
    details: 'Diving deep into packet forensics using Wireshark, SIEM threat tracking, threat detection, and standard containment guidelines.',
    status: 'upcoming'
  }
];

export const projects: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Secure Bank Management System',
    technology: 'Java & File Database',
    description: 'A console-based secure banking transaction environment featuring object-oriented encapsulation and file-system database security.',
    githubUrl: 'https://github.com/mohammad-safwan-v90/Bank-Management-System-project',
    features: [
      'Encrypted console-based transaction portal separating admin and client privileges',
      'Account identifiers with secure multi-factor lookup validation',
      'High-integrity file IO transaction stream with stateful record locks',
      'Comprehensive audit logs capturing deposits, withdrawals, and access violations',
      'Robust OOP framework ensuring data abstraction and preventing structural leaks'
    ],
    role: 'Sole Security Developer',
    challenges: 'Designing a secure file-based storage architecture that safely reads/writes client states without corruption during concurrent read requests.',
    problemSolved: 'Replaced insecure memory storage with structured, persistent file serialization protected by custom access-checking logic.',
    architecture: 'Standard Model-View-Controller (MVC) console flow. Controllers manage validation, models bind file storage serialization, and view layers handle interface rendering.',
    lessonsLearned: 'Acquired core competencies in robust validation checking, exception propagation, and preventing memory leaks in active IO streams.',
    difficulty: 'Intermediate',
    duration: '4 Weeks',
    status: 'Completed',
    techBadges: ['Java SE', 'File I/O Streams', 'Data Encryption', 'OOP Design', 'Thread Safety']
  },
  {
    id: 'proj-2',
    title: 'Ink Never Rests',
    technology: 'Godot Engine (GDScript)',
    description: 'An atmospheric, narrative-driven psychological suspense thriller employing complex event scripting, spatial sound, and immersive lighting systems.',
    playUrl: 'https://kiritov90.itch.io/ink-never-rests',
    githubUrl: 'https://github.com/mohammad-safwan-v90/INK-NEVER-RESTS',
    features: [
      'Interactive objective checking scripts controlling structural game triggers',
      'Positional spatial sound emitters triggering realistic ambient cues',
      'Dynamic lighting shaders with atmospheric fog, shadows, and occlusions',
      'Procedural puzzles requiring logical state tracking and user state checks',
      'Fluid asset streaming optimized for high performant rendering'
    ],
    role: 'Lead Gameplay Engineer & Script Architect',
    challenges: 'Optimizing high-fidelity lighting and complex event tracking scripts within Godot to run efficiently on low-spec systems.',
    problemSolved: 'Designed a modular scripting manager that pooled spatial nodes and paused inactive off-screen elements, reducing resource draw by 40%.',
    architecture: 'Modular Node-Based Hierarchy. Event handlers communicate via signal busses to separate sound, lighting, and core game logic components.',
    lessonsLearned: 'Deepened mastery over state machines, asset pipelining, mathematical vector positioning, and resource optimization under hardware constraints.',
    difficulty: 'Hard',
    duration: '8 Weeks',
    status: 'Completed',
    techBadges: ['GDScript', 'Godot Engine', '2D/3D Math', 'State Machines', 'GPU Shaders', 'Asset Optimization']
  }
];

export const certifications: CertificationItem[] = [
  {
    name: 'Cisco Certified Network Associate (CCNA 200-301)',
    code: 'CCNA',
    status: 'ongoing',
    progress: 3,
    description: 'Covers fundamental network security, IP routing protocols, switching infrastructure, and software-defined networking paradigms.',
    startedDate: '9 July 2026',
    currentStage: 'Network Fundamentals & IP Access Rules',
    goal: 'Pass Cisco 200-301 Certification Exam',
    estimatedCompletion: 'September 2026',
    currentModule: 'Module 1: Network Fundamentals (IP Addressing, Subnets, OSI Model)',
    lessonsCompleted: '12 / 60 Sessions',
    nextMilestone: 'Advanced Subnetting & Routing (OSPF, Static)',
    learningObjectives: [
      'Master IPv4/IPv6 addressing schemes and complex variable-length subnetting (VLSM)',
      'Configure enterprise switching layers (VLANs, STP, EtherChannel)',
      'Secure networking routes using Access Control Lists (ACLs) and SSH protocols'
    ]
  },
  {
    name: 'Red Hat Certified System Administrator (RHCSA EX200)',
    code: 'RHCSA',
    status: 'ongoing',
    progress: 2,
    description: 'Demonstrates comprehensive system administration competence across corporate Red Hat Enterprise Linux environments.',
    startedDate: '9 July 2026',
    currentStage: 'System Access & Terminal Operations',
    goal: 'Pass Red Hat EX200 Exam',
    estimatedCompletion: 'October 2026',
    currentModule: 'Module 1: RHEL Core Operations (Accessing terminal, file command structures)',
    lessonsCompleted: '8 / 45 Sessions',
    nextMilestone: 'User Administration, Group Policies & Permissions',
    learningObjectives: [
      'Manage files, directories, terminal shells, and system documentation commands',
      'Create and configure storage systems, swap files, permissions, and ACL systems',
      'Configure local firewall rules, network profiles, and secure shell (SSH) daemons'
    ]
  },
  {
    name: 'Red Hat Certified Engineer (RHCE EX294)',
    code: 'RHCE',
    status: 'ongoing',
    progress: 2,
    description: 'Validates automation proficiency, orchestrating environments using Ansible, and deploying system configurations.',
    startedDate: '9 July 2026',
    currentStage: 'Ansible Engine Setup',
    goal: 'Pass Red Hat EX294 Automation Exam',
    estimatedCompletion: 'December 2026',
    currentModule: 'Module 1: Introduction to Ansible Architecture and YAML configurations',
    lessonsCompleted: '5 / 40 Sessions',
    nextMilestone: 'Ansible Playbooks, Variables, and Host Configuration',
    learningObjectives: [
      'Install and configure Ansible control nodes and managed endpoints',
      'Write structured Ansible Playbooks to automate package and user deployments',
      'Deploy and secure template-based services across multi-node servers'
    ]
  },
  {
    name: 'AWS Certified Solutions Architect - Associate',
    code: 'AWS SAA',
    status: 'ongoing',
    progress: 3,
    description: 'Covers secure, highly available, cost-effective, and robust cloud environments utilizing core AWS services.',
    startedDate: '9 July 2026',
    currentStage: 'IAM Security & Basic Compute',
    goal: 'Pass AWS SAA-C03 Certification Exam',
    estimatedCompletion: 'November 2026',
    currentModule: 'Module 1: Cloud Infrastructure & Identity Access Management (IAM)',
    lessonsCompleted: '10 / 55 Sessions',
    nextMilestone: 'Virtual Private Cloud (VPC) Networking & Cloud Security Groups',
    learningObjectives: [
      'Architect highly resilient, secure infrastructures utilizing Multi-AZ deployments',
      'Configure IAM access controls, Bucket Policies, and KMS encryption systems',
      'Deploy Virtual Private Clouds (VPCs), Subnets, NAT Gateways, and Route53 tables'
    ]
  },
  {
    name: 'Python Programming & Scripting',
    code: 'PYTHON',
    status: 'ongoing',
    progress: 4,
    description: 'Focuses on automation scripts, network operations, raw socket scanning, and parsing system logs.',
    startedDate: '9 July 2026',
    currentStage: 'Python Syntax & Logic Flows',
    goal: 'Engineering System Scanners & Automation APIs',
    estimatedCompletion: 'August 2026',
    currentModule: 'Module 1: Basic foundations (Types, Lists, Conditions, loops)',
    lessonsCompleted: '15 / 50 Sessions',
    nextMilestone: 'Functions, File Handling, and Network Socket Scanners',
    learningObjectives: [
      'Master data models, file access patterns, and exception logging routines',
      'Implement custom network scanners and log parsers utilizing Socket/Sys modules',
      'Automate system administration chores and interact with REST APIs programmatically'
    ]
  }
];

export const whyHireMe: HireReason[] = [
  {
    title: 'Proactive Learning Mindset',
    description: 'Highly self-motivated student diving deep into enterprise networking, secure systems, and cloud infrastructure directly alongside academic studies.',
    icon: 'Brain'
  },
  {
    title: 'Analytical Security Thinker',
    description: 'Approaches logs, networking, and system issues methodically, dissecting threats and configurations step-by-step.',
    icon: 'ShieldAlert'
  },
  {
    title: 'Commitment to Compliance',
    description: 'Focused on industry standards and cybersecurity frameworks, bringing a security-first approach to software development, administration, and network topologies.',
    icon: 'CheckSquare'
  },
  {
    title: 'Hands-on Technical Experience',
    description: 'Pragmatic system builder. Highly comfortable configuring Packet Tracer layouts, administering Linux nodes, and developing custom scripts in Python.',
    icon: 'Terminal'
  },
  {
    title: 'Clear Team Communicator',
    description: 'Understands that cybersecurity is as much about people as technology. Drafts exhaustive documentations and works collaboratively in cross-functional environments.',
    icon: 'Users'
  },
  {
    title: 'Ready for Security Operations',
    description: 'Equipped with fundamental understanding of networking protocols, packet examination (Wireshark), log analysis, and system hardening routines.',
    icon: 'Cpu'
  }
];
