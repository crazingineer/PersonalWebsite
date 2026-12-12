export type RegionCode = 'CA' | 'IN';

export type RoleLens = 'all' | 'architect' | 'developer' | 'data-ai';

export type ConcreteRoleLens = Exclude<RoleLens, 'all'>;

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export type OrganizationBrandKey = 'kpi-partners' | 'wilfrid-laurier' | 'accenture';

export type InstitutionBrandKey = 'wilfrid-laurier' | 'sppu';

export type CertTier = 'expert' | 'associate' | 'fundamentals';

export interface Certification {
  code: string;
  name: string;
  category: 'Architect' | 'Developer' | 'Cloud' | 'Data' | 'AI' | 'Fundamentals';
  tier: CertTier;
  focus: string;
  roleLenses: ConcreteRoleLens[];
}

export interface CaseStudy {
  id: string;
  domain: 'Healthcare' | 'Cloud & Data' | 'Higher Ed' | 'Enterprise Migration';
  domainLabel: string;
  title: string;
  organization: string;
  brandKey: OrganizationBrandKey;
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
  roleLenses: ConcreteRoleLens[];
  architectureFlowId?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  brandKey: OrganizationBrandKey;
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
  institutionKey: InstitutionBrandKey;
  campusImageAlt: string;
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
  roleLenses: ConcreteRoleLens[];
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

export type BlueprintVisualMode =
  | 'ingest'
  | 'split'
  | 'ai-eval'
  | 'gate-block'
  | 'retry-loop'
  | 'freshness-gate'
  | 'gateway-handoff'
  | 'wave-sequence'
  | 'recovery-loop'
  | 'parallel-fanout'
  | 'atomic-merge'
  | 'finops-scale'
  | 'corpus-train'
  | 'audit-compare';

export interface ArchitectureStep {
  id: string;
  layer: 'Data' | 'Orchestration' | 'AI' | 'Interface' | 'Governance';
  component: string;
  shortNodeLabel: string;
  storyTitle: string;
  action: string;
  narrative: string;
  businessImpact: string;
  output: string;
  safeguardLabel?: string;
  branchNote?: string;
  visualMode: BlueprintVisualMode;
  technicalArtifactLabel?: string;
  technicalArtifact?: string;
}

export interface ArchitectureFlow {
  id: string;
  shortTitle: string;
  title: string;
  diagramSubtitle: string;
  context: string;
  outcome: string;
  constraintTitle: string;
  constraintDetail: string;
  roleLenses: ConcreteRoleLens[];
  steps: ArchitectureStep[];
}
