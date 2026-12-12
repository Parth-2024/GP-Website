import { ProjectCategory, ProjectItem } from "@/types";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Web & App Development",
  "Business Automation",
  "AI & Agent Workflows",
  "Cloud & Custom Software",
  "Autonomous Infrastructure",
] as const;

/**
 * Editable portfolio dataset for Global Podium Technologies (GP Tech).
 * Verified client projects should be added here only after formal client approval.
 */
export const PROJECTS: ProjectItem[] = [];
