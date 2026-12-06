export type SectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'labs'
  | 'certifications'
  | 'education'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface HeroHighlight {
  label: string;
  value: string;
  detail: string;
}

export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export type ProjectCategory =
  | 'defensive-security'
  | 'offensive-security'
  | 'development'
  | 'game-development';

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectScenario {
  code: string;
  title: string;
  status: 'planned' | 'implemented' | 'verified';
  summary: string;
}

export interface ProjectCaseStudy {
  problemStatement: string;
  objectives: string[];
  architecture: string;
  implementation: string[];
  methodology: string[];
  engineeringChallenges: string[];
  testingEvidence: string[];
  results: string[];
  limitations: string[];
  futureImprovements: string[];
  companionFeatures?: string[];
  companionNote?: string;
  scenarios?: ProjectScenario[];
  studyAreas?: string[];
  labDomain?: string;
  assignedDate?: string;
  targetDeadline?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  classification: string;
  status: ProjectStatus;
  statusLabel: string;
  category: ProjectCategory;
  featured: boolean;
  contextNote?: string;
  technologies: string[];
  description: string;
  highlights: string[];
  metrics: ProjectMetric[];
  screenshots: ProjectScreenshot[];
  repositoryUrl?: string;
  demoUrl?: string;
  demoNote?: string;
  externalUrl?: string;
  externalLabel?: string;
  diagramType?: 'rdrs-pipeline' | 'nexora-topology';
  caseStudy: ProjectCaseStudy;
}

export type SkillProficiencyStage =
  | 'Foundational Knowledge'
  | 'Project Experience'
  | 'Training Completed'
  | 'Currently Learning';

export interface SkillItem {
  name: string;
  stage: SkillProficiencyStage;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  periodDisplay: string;
  officialDates: string;
  status: 'ongoing' | 'completed';
  statusLabel: string;
  nature: string;
  description: string;
  highlights: string[];
  associatedProjectId?: string;
  disclaimer?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  college: string;
  university: string;
  graduationDate: string;
  location: string;
  academicScore?: string;
  showScore: boolean;
  notes?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  category: string;
  status: 'completed' | 'in-progress';
  statusLabel: string;
  dateLabel: string;
  trainingPeriod?: string;
  score?: string;
  credits?: number;
  topics?: string[];
  details: string[];
  verificationNote?: string;
  driveFileId?: string;
  certificateUrl?: string;
  downloadUrl?: string;
  certificatePreviewImage?: string;
  certificatePreviewAlt?: string;
  evidenceNote?: string;
}

export type TrainingModuleStatus =
  | 'training-completed-exam-pending'
  | 'scheduled'
  | 'in-progress'
  | 'not-started';

export interface TrainingModuleItem {
  id: string;
  subject: string;
  organization: string;
  status: TrainingModuleStatus;
  completedDate?: string;
  examStatus?: string;
  startDate?: string;
  startDateLabel?: string;
  notes?: string;
}

export interface TrainingProgramConfig {
  organization: string;
  programTitle: string;
  overviewNote: string;
  certificationDisclaimer: string;
  modules: TrainingModuleItem[];
}

export type LabCategory =
  | 'Windows Event Log Analysis'
  | 'Linux Log Investigation'
  | 'Phishing Email Analysis'
  | 'Network Traffic Analysis'
  | 'SIEM Alert Investigation'
  | 'Brute-force Detection'
  | 'Incident Response'
  | 'Active Directory Security';

export interface SecurityLabEntry {
  id: string;
  title: string;
  category: LabCategory;
  date: string;
  verificationStatus: 'Verified' | 'Completed Lab' | 'In Progress';
  objective: string;
  environment: string;
  tools: string[];
  methodology: string[];
  observations: string[];
  evidence: string[];
  lessonsLearned: string[];
  remediation: string[];
  mitreAttack?: string[];
}

export interface RepositoryLink {
  id: string;
  name: string;
  description: string;
  url: string;
  primaryLanguage: string;
  relatedProjectId?: string;
}

export interface SiteContent {
  seo: {
    title: string;
    description: string;
    siteName: string;
    canonicalDomain: string;
  };
  navigation: NavItem[];
  personal: {
    fullName: string;
    shortName: string;
    monogram: string;
    headline: string;
    supportingLine: string;
    location: string;
    availability: string;
    email: string;
    emailSubject: string;
    emailBody: string;
    phoneDisplay: string;
    phoneTel: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    linkedinUrl: string;
    githubUrl: string;
    existingPortfolioUrl: string;
    profileImageUrl: string | null;
    profileImageFallbackUrl?: string | null;
    profileImageDriveId?: string;
    profileImageDriveShareUrl?: string;
    profileImageAlt: string;
    targetRoles: string[];
  };
  hero: {
    intro: string;
    highlights: HeroHighlight[];
  };
  about: {
    heading: string;
    paragraphs: string[];
    careerObjective: string;
    focusAreas: string[];
  };
  projects: ProjectItem[];
  skills: SkillCategory[];
  experience: ExperienceItem[];
  labs: {
    heading: string;
    subheading: string;
    emptyStateTitle: string;
    emptyStateDescription: string;
    plannedCategories: LabCategory[];
    entries: SecurityLabEntry[];
  };
  education: EducationItem[];
  certifications: CertificationItem[];
  trainingProgram: TrainingProgramConfig;
  githubShowcase: {
    heading: string;
    description: string;
    repositories: RepositoryLink[];
  };
  resume: {
    enabled: boolean;
    driveFileId: string;
    viewUrl: string;
    downloadUrl: string;
    printUrl: string;
    fileName: string;
    pendingTitle: string;
    pendingMessage: string;
    printInstruction: string;
    printUnavailableMessage: string;
    unavailableMessage: string;
  };
  profileSummary: {
    roleSubtitle: string;
    summary: string;
    whatIDo: {
      statement: string;
      stage:
        | 'Project Experience'
        | 'Training Completed'
        | 'Ongoing Training'
        | 'Scheduled Training'
        | 'Planned Lab';
    }[];
  };
  contact: {
    heading: string;
    subheading: string;
    availabilityNote: string;
  };
}
