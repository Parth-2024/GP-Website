export type ServiceSlug =
  | "web-app-development"
  | "business-automation"
  | "ai-agent-workflows"
  | "cloud-custom-software"
  | "autonomous-infrastructure";

export type ServiceIconName =
  | "Code2"
  | "Workflow"
  | "BrainCircuit"
  | "CloudCog"
  | "ServerCog";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  verticalNumber: string;
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  icon: ServiceIconName;
  tagline: string;
  shortDescription: string;
  heroDescription: string;
  introduction: string;
  engagementNote: string;
  problemsSolved: {
    title: string;
    description: string;
  }[];
  solutionCategories: {
    title: string;
    description: string;
  }[];
  technologyAreas: {
    group: string;
    items: string[];
    note?: string;
  }[];
  useCases: {
    title: string;
    scenario: string;
  }[];
  faqs: FaqItem[];
  ctaLabel: string;
  visualVariant: ServiceSlug;
}

export type ProjectCategory =
  | "Web & App Development"
  | "Business Automation"
  | "AI & Agent Workflows"
  | "Cloud & Custom Software"
  | "Autonomous Infrastructure";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  technologies: string[];
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  detailUrl?: string;
  isDemonstration?: boolean;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  keyOutputs: string[];
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export const TIME_SLOTS = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 02:00 PM",
  "02:00 PM – 04:00 PM",
  "04:00 PM – 06:00 PM",
] as const;

export type PreferredTimeSlot = (typeof TIME_SLOTS)[number];

export interface ConsultationFormValues {
  fullName: string;
  email: string;
  company?: string;
  phone?: string;
  service: ServiceSlug;
  preferredDate: string;
  preferredTime: PreferredTimeSlot;
  requirements: string;
  /** Honeypot anti-spam field — must stay empty for legitimate users */
  website?: string;
}

export interface ConsultationApiResponse {
  success: boolean;
  message: string;
  code?:
    | "VALIDATION_ERROR"
    | "RATE_LIMITED"
    | "CONFIG_MISSING"
    | "EMAIL_DELIVERY_FAILED"
    | "SPAM_DETECTED"
    | "INTERNAL_ERROR";
  fieldErrors?: Record<string, string[]>;
}
