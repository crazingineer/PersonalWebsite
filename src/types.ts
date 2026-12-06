export type RegionCode = 'CA' | 'IN';

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface Certification {
  code: string;
  name: string;
  category: 'Architect' | 'Developer' | 'Cloud' | 'AI' | 'Fundamentals';
  focus: string;
}

export interface CaseStudy {
  id: string;
  domain: 'Healthcare' | 'Cloud & Data' | 'Higher Ed' | 'Enterprise Migration';
  domainLabel: string;
  title: string;
  organization: string;
  role: string;
  period: string;
  summary: string;
  metrics: {
    value: string;
    label: string;
  }[];
  problem: string;
  solution: string[];
  adr: {
    decision: string;
    alternativesConsidered: string;
    tradeoff: string;
  };
  stack: string[];
  architectureFlowId?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location?: string;
  period: string;
  employmentType: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  period: string;
  focus: string;
}

export interface TechnicalProject {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  metric: string;
  overview: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface RegionalProfile {
  region: RegionCode;
  regionName: string;
  pageTitle: string;
  metaDescription: string;
  showPortrait: boolean;
  portraitSrc?: string;
  locationLabel: string;
  workArrangement: string;
  availabilityNote: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  linkedin: string;
  resumePdfPath: string;
  resumeDownloadName: string;
  resumeButtonLabel: string;
  heroKicker: string;
  heroHeadline: string;
  heroSummary: string;
  heroSecondaryNote: string;
  recruiterHighlights: {
    label: string;
    value: string;
  }[];
  impactMetrics: ImpactMetric[];
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: TechnicalProject[];
  contactHeadline: string;
  contactSummary: string;
  hiringContextNote: string;
  footerLocation: string;
}

export interface ArchitectureStep {
  id: string;
  layer: 'Data' | 'Orchestration' | 'AI' | 'Interface' | 'Governance';
  component: string;
  action: string;
  detail: string;
  output: string;
  technicalArtifact?: string;
}

export interface ArchitectureFlow {
  id: string;
  shortTitle: string;
  title: string;
  context: string;
  outcome: string;
  constraintTitle: string;
  constraintDetail: string;
  steps: ArchitectureStep[];
}
