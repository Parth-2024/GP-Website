import { ProcessStep } from "@/types";

/**
 * Official 5-step delivery methodology ("HOW WE WORK — From idea to impact.")
 * sourced from Company Doc/Global_Podium_Technologies_Brochure.pdf (Page 9).
 */
export const HOMEPAGE_PROCESS_STEPS = [
  {
    stepNumber: "01",
    title: "Discover",
    description:
      "Understand your business, challenges, requirements and objectives.",
  },
  {
    stepNumber: "02",
    title: "Strategise",
    description:
      "Shape a practical technology roadmap aligned with your goals.",
  },
  {
    stepNumber: "03",
    title: "Build",
    description:
      "Engineer, develop and integrate with quality and scalability in mind.",
  },
  {
    stepNumber: "04",
    title: "Deploy",
    description: "Test, implement and launch with reliability at the centre.",
  },
  {
    stepNumber: "05",
    title: "Evolve",
    description:
      "Optimise, maintain and improve your technology ecosystem.",
  },
];

export const DETAILED_PROCESS_STAGES: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Discover",
    shortDescription:
      "Understand your business, challenges, requirements and objectives.",
    detailedDescription:
      "Every engagement starts with curiosity and focused listening. We examine your operational context, user workflows, technical constraints, and desired business outcomes before recommending any technical path.",
    keyOutputs: [
      "Clarified business objectives and problem statement",
      "Workflow, user, and integration requirements",
      "Alignment across standalone or roadmap scope",
    ],
  },
  {
    stepNumber: "02",
    title: "Strategise",
    shortDescription:
      "Shape a practical technology roadmap aligned with your goals.",
    detailedDescription:
      "We translate discovery insights into a realistic, outcome-oriented architecture and delivery plan, selecting the right combination of web/app, automation, AI, cloud software, and infrastructure.",
    keyOutputs: [
      "Practical solution architecture and stack selection",
      "Phased technology roadmap and milestone plan",
      "Clear scope boundaries and acceptance criteria",
    ],
  },
  {
    stepNumber: "03",
    title: "Build",
    shortDescription:
      "Engineer, develop and integrate with quality and scalability in mind.",
    detailedDescription:
      "Our engineering workflow builds cleanly and iteratively, crafting responsive interfaces, connected automations, grounded AI workflows, custom backend systems, and Infrastructure as Code.",
    keyOutputs: [
      "Modular, maintainable application and API code",
      "Connected integrations and automated workflows",
      "Iterative review checkpoints with stakeholders",
    ],
  },
  {
    stepNumber: "04",
    title: "Deploy",
    shortDescription:
      "Test, implement and launch with reliability at the centre.",
    detailedDescription:
      "Before launch, we verify functional behavior, validation, security hygiene, observability, and responsive usability across devices, delivering a smooth, dependable rollout.",
    keyOutputs: [
      "Functional, security, and cross-device verification",
      "Repeatable deployment and environment configuration",
      "Structured handover and launch walkthrough",
    ],
  },
  {
    stepNumber: "05",
    title: "Evolve",
    shortDescription:
      "Optimise, maintain and improve your technology ecosystem.",
    detailedDescription:
      "Launch is the beginning of real-world learning. Where included in your engagement, we help monitor, optimise, maintain, and extend your systems as your business and requirements grow.",
    keyOutputs: [
      "Ongoing maintenance and reliability optimisation",
      "Incremental feature and automation expansion",
      "Roadmap evolution aligned with business growth",
    ],
  },
];
