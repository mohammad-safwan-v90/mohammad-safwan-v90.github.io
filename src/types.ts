/**
 * Types and interfaces for Mohammad Safwan Shaukat Ainarkar's Portfolio.
 */

export interface StatCard {
  label: string;
  value: string;
  icon: string;
  suffix?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  university: string;
  duration: string;
  cgpa?: string;
  semester: string;
  pendingPaper?: string;
}

export type SkillCategory = 
  | 'Networking'
  | 'Cybersecurity'
  | 'Programming'
  | 'Cloud'
  | 'Tools';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  levelPercent: number; // For progress bar / radial indicator
  isOngoing?: boolean;
}

export interface LearningStage {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  details: string;
  status: 'completed' | 'active' | 'upcoming';
}

export interface ProjectItem {
  id: string;
  title: string;
  technology: string;
  description: string;
  githubUrl?: string;
  playUrl?: string;
  image?: string;
  features: string[];
  role: string;
  challenges?: string;
  
  // Refined Cybersecurity portfolio fields
  problemSolved?: string;
  architecture?: string;
  lessonsLearned?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard' | 'Intermediate';
  duration?: string;
  status?: 'Completed' | 'In Progress' | 'Maintenance';
  techBadges?: string[];
}

export interface CertificationItem {
  name: string;
  code?: string;
  status: 'completed' | 'ongoing' | 'future';
  progress: number; // percentage completed
  description: string;
  startedDate?: string;
  currentStage?: string;
  goal?: string;
  estimatedCompletion?: string;
  
  // Refined Cybersecurity recruiter fields
  currentModule?: string;
  lessonsCompleted?: string;
  nextMilestone?: string;
  learningObjectives?: string[];
}

export interface HireReason {
  title: string;
  description: string;
  icon: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface ToastItem {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning';
  iconType?: 'mail' | 'whatsapp' | 'phone' | 'success';
}

