export interface ProfileInfo {
  id: number;
  name: string;
  title: string;
  subtitle: string;
  summary: string;
  location: string;
  phone: string;
  email: string;
  linkedInUrl: string;
  gitHubUrl: string;
  yearsOfExperience: number;
  highlightTags: string[];
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  location: string;
  isCurrent: boolean;
  responsibilities: string[];
  technologies: string[];
}

export interface ArchitectureNode {
  name: string;
  type: 'Client' | 'API' | 'Service' | 'Repository' | 'Database';
  description: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  keyImpact: string;
  iconName: string;
  technologies: string[];
  highlights: string[];
  architectureFlow: ArchitectureNode[];
  isFeatured: boolean;
}

export interface SkillDetail {
  name: string;
  context: string;
  level: string;
  usedInProjects: string[];
}

export interface SkillCategory {
  id: number;
  categoryName: string;
  iconName: string;
  skills: SkillDetail[];
}

export interface AchievementItem {
  id: number;
  title: string;
  organization: string;
  description: string;
  badgeText: string;
}

export interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  grade: string;
  details: string;
}

export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  transactionId: string;
  timestamp: string;
  apiVersion: string;
  processedBy: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  serverTime: string;
  framework: string;
  executionTimeMs: number;
}
