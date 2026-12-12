import { ServiceDefinition, ServiceSlug } from "@/types";

/**
 * Official five service verticals sourced from
 * Company Doc/Global_Podium_Technologies_Brochure.pdf.
 */
export const SERVICES: ServiceDefinition[] = [
  {
    verticalNumber: "01",
    slug: "web-app-development",
    title: "Web & App Development",
    shortTitle: "Web & App Development",
    icon: "Code2",
    tagline: "Digital experiences. Built to perform.",
    shortDescription:
      "We design and develop modern, responsive and scalable digital platforms that help businesses establish their presence, engage audiences and deliver seamless digital experiences.",
    heroDescription:
      "Digital experiences that perform — modern corporate websites, custom web applications, progressive web apps, and Android & iOS mobile experiences.",
    introduction:
      "Your digital platforms shape how customers, partners, and teams interact with your organisation every day. Global Podium Technologies designs and develops responsive websites, portals, marketplaces, progressive web apps, and mobile applications engineered for speed, usability, and long-term scalability.",
    engagementNote:
      "Engagements can be scoped as standalone projects or integrated into a broader technology roadmap.",
    problemsSolved: [
      {
        title: "Outdated or Fragmented Digital Presence",
        description:
          "Replace rigid legacy sites with fast, responsive corporate websites and business portals built around clear user journeys.",
      },
      {
        title: "Disconnected Web & Mobile Experiences",
        description:
          "Unify web applications, PWAs, and Android/iOS apps with shared design clarity and dependable API integrations.",
      },
      {
        title: "Limited Integration With Business Systems",
        description:
          "Connect digital storefronts, customer portals, and third-party APIs smoothly without brittle manual handoffs.",
      },
    ],
    solutionCategories: [
      {
        title: "Corporate Websites & Business Portals",
        description:
          "High-credibility company flagships and stakeholder portals tailored to your brand and goals.",
      },
      {
        title: "E-Commerce & Marketplace Development",
        description:
          "Scalable storefronts and multi-sided marketplace experiences engineered for smooth discovery and conversion.",
      },
      {
        title: "Custom Web Applications",
        description:
          "Interactive browser-based tools, dashboards, and client workspaces built for everyday operational performance.",
      },
      {
        title: "Android & iOS Application Development",
        description:
          "Intuitive mobile applications delivering responsive touch experiences across Android and iOS devices.",
      },
      {
        title: "Progressive Web Applications (PWA)",
        description:
          "App-like web experiences combining browser reach with fast loading and mobile-friendly responsiveness.",
      },
      {
        title: "UI/UX Design & Prototyping",
        description:
          "Clear information architecture, interactive prototypes, and accessible interfaces shaped around real users.",
      },
      {
        title: "Website Revamping & Maintenance",
        description:
          "Modernize existing web properties for better performance, mobile ergonomics, and ongoing maintainability.",
      },
      {
        title: "API Development & Third-Party Integrations",
        description:
          "Clean, reliable backend endpoints connecting payment, communication, CRM, and operational services.",
      },
    ],
    technologyAreas: [
      {
        group: "Core Platform Engineering",
        items: [
          "Responsive Web & PWA Architecture",
          "Android & iOS Mobile Engineering",
          "UI/UX Prototyping & Accessibility",
          "API Development & Third-Party Integrations",
        ],
        note: "Specific frameworks and hosting environments are selected during Strategise based on product roadmap and maintainability goals.",
      },
    ],
    useCases: [
      {
        title: "Corporate Flagships & Client Portals",
        scenario:
          "Establish an authoritative digital presence with structured service pages, consultation flows, and self-service portals.",
      },
      {
        title: "E-Commerce & Digital Marketplaces",
        scenario:
          "Launch responsive catalog browsing, structured order workflows, and connected backend integrations.",
      },
      {
        title: "Cross-Platform Web & Mobile Products",
        scenario:
          "Serve customers and teams seamlessly across desktop browsers, PWAs, and native/cross-platform mobile apps.",
      },
    ],
    faqs: [
      {
        id: "wa-standalone-roadmap",
        question: "Can we start with a website or app as a standalone project?",
        answer:
          "Yes. Web & App Development engagements can be scoped as standalone projects or integrated into a broader automation, AI, or cloud technology roadmap.",
      },
      {
        id: "wa-platforms",
        question: "Do you build both web applications and mobile apps?",
        answer:
          "Yes. This vertical covers corporate websites, custom web applications, progressive web apps (PWAs), and Android & iOS mobile application development.",
      },
      {
        id: "wa-revamp",
        question: "Can GP Tech revamp and maintain an existing website?",
        answer:
          "Yes. We handle website revamping and ongoing maintenance to improve speed, responsive layout quality, and technical maintainability.",
      },
    ],
    ctaLabel: "Discuss Your Web & App Project",
    visualVariant: "web-app-development",
  },
  {
    verticalNumber: "02",
    slug: "business-automation",
    title: "Business Automation",
    shortTitle: "Business Automation",
    icon: "Workflow",
    tagline: "Less manual work. More meaningful progress.",
    shortDescription:
      "We streamline repetitive processes, reduce operational bottlenecks and improve productivity through connected automation.",
    heroDescription:
      "Streamline repetitive workflows across CRM, ERP, sales, HR, data synchronisation, and reporting with connected business automation.",
    introduction:
      "Manual data entry, fragmented spreadsheets, and slow approval chains drain team focus from high-value work. Global Podium Technologies designs connected automation pipelines that keep systems in sync, eliminate repetitive handoffs, and give leaders timely operational visibility.",
    engagementNote:
      "Engagements can be scoped as standalone projects or integrated into a broader technology roadmap.",
    problemsSolved: [
      {
        title: "Repetitive Manual Work & Bottlenecks",
        description:
          "Replace manual copy-paste routines and delayed email follow-ups with structured, rule-driven workflow automation.",
      },
      {
        title: "Disconnected CRM, ERP & HR Tools",
        description:
          "Synchronise records cleanly across sales, finance, recruitment, and operational software so teams work from consistent data.",
      },
      {
        title: "Delayed Operational Visibility",
        description:
          "Automate recurring reporting and real-time notifications so stakeholders act on current information.",
      },
    ],
    solutionCategories: [
      {
        title: "Business Process Automation",
        description:
          "End-to-end digitisation and orchestration of recurring operational procedures.",
      },
      {
        title: "Workflow & Approval Automation",
        description:
          "Automated routing, status tracking, and multi-stage approval pipelines with clear auditability.",
      },
      {
        title: "CRM & ERP Automation",
        description:
          "Keep customer, order, invoicing, and resource records synchronised across core business platforms.",
      },
      {
        title: "Lead Management & Sales Automation",
        description:
          "Capture, enrich, route, and follow up on incoming leads automatically without missed opportunities.",
      },
      {
        title: "HR & Recruitment Workflows",
        description:
          "Streamline candidate intake, interview scheduling, onboarding checklists, and internal approvals.",
      },
      {
        title: "Data Synchronisation & Integration",
        description:
          "Connect independent applications, webhooks, and databases into reliable two-way or event-driven pipelines.",
      },
      {
        title: "Automated Reporting & Notifications",
        description:
          "Generate scheduled operational summaries and exception alerts delivered straight to relevant teams.",
      },
      {
        title: "Custom Business Automation",
        description:
          "Bespoke automation scripts, connectors, and internal services tailored to specialized operational rules.",
      },
    ],
    technologyAreas: [
      {
        group: "Automation & Integration Focus",
        items: [
          "Event-Driven & Scheduled Workflows",
          "CRM, ERP & HR System Connectors",
          "Data Synchronisation & Validation",
          "Automated Alerts & Reporting Pipelines",
        ],
        note: "Automation architecture is matched to your existing tools, security requirements, and team handoff rules.",
      },
    ],
    useCases: [
      {
        title: "Lead-to-Onboarding Pipelines",
        scenario:
          "Automatically route incoming inquiries into your CRM, trigger notifications, and initiate client onboarding tasks.",
      },
      {
        title: "Cross-Department Approval Flows",
        scenario:
          "Eliminate email bottlenecks in procurement, expense, or HR approvals with structured automated routing.",
      },
      {
        title: "Scheduled Executive & Ops Reporting",
        scenario:
          "Aggregate operational records across systems and deliver consistent summary digests automatically.",
      },
    ],
    faqs: [
      {
        id: "ba-existing-tools",
        question: "Can you automate workflows across tools we already use?",
        answer:
          "Yes. We design integrations and automation around your existing CRM, ERP, HR, email, and internal systems wherever APIs or structured connectors are available.",
      },
      {
        id: "ba-custom",
        question: "What if our approval or reporting rules are non-standard?",
        answer:
          "We build custom business automation logic tailored directly to your operational rules rather than forcing generic templates.",
      },
      {
        id: "ba-ai-combo",
        question: "Can Business Automation be combined with AI & Agent Workflows?",
        answer:
          "Yes. Deterministic automation pipelines often pair naturally with AI document processing or intelligent triage steps when unstructured data is involved.",
      },
    ],
    ctaLabel: "Discuss Your Automation Project",
    visualVariant: "business-automation",
  },
  {
    verticalNumber: "03",
    slug: "ai-agent-workflows",
    title: "AI & Agent Workflows",
    shortTitle: "AI & Agent Workflows",
    icon: "BrainCircuit",
    tagline: "Making AI work for your business.",
    shortDescription:
      "We develop AI-powered solutions and intelligent agents that help process information, support decisions and deliver smarter customer and operational experiences.",
    heroDescription:
      "Intelligent systems that work for your business — custom AI integrations, chatbots, RAG knowledge systems, intelligent document processing, and autonomous multi-agent workflows.",
    introduction:
      "Adopting AI meaningfully requires more than connecting a generic prompt box. Global Podium Technologies builds grounded, reliable AI systems and agent workflows—combining retrieval-augmented generation, structured tool calling, and human-in-the-loop guardrails so AI delivers practical operational value.",
    engagementNote:
      "Engagements can be scoped as standalone projects or integrated into a broader technology roadmap.",
    problemsSolved: [
      {
        title: "High-Volume Unstructured Information",
        description:
          "Process documents, emails, and support inquiries rapidly using intelligent document processing and grounded extraction.",
      },
      {
        title: "Slow Knowledge Discovery Across Teams",
        description:
          "Surface accurate answers from internal manuals, policies, and records through Retrieval-Augmented Generation (RAG).",
      },
      {
        title: "Multi-Step Cognitive Tasks Requiring Coordination",
        description:
          "Orchestrate autonomous and multi-agent workflows that research, draft, validate, and route tasks with clear oversight.",
      },
    ],
    solutionCategories: [
      {
        title: "Custom AI Solutions & Integrations",
        description:
          "Embed tailored AI capabilities directly into your products, portals, and internal operating workflows.",
      },
      {
        title: "AI Chatbots & Virtual Assistants",
        description:
          "Conversational interfaces engineered with clear guardrails, domain grounding, and escalation flows.",
      },
      {
        title: "AI-Powered Customer Support",
        description:
          "Assist support teams and end users with fast triage, contextual answers, and ticket summarization.",
      },
      {
        title: "Autonomous AI Agents",
        description:
          "Goal-oriented agents capable of executing structured multi-step tool workflows under defined boundaries.",
      },
      {
        title: "Multi-Agent Workflow Development",
        description:
          "Coordinated agent pipelines splitting specialized tasks like extraction, verification, and synthesis.",
      },
      {
        title: "Retrieval-Augmented Generation (RAG)",
        description:
          "Ground model responses strictly in your approved documents and structured data sources.",
      },
      {
        title: "Intelligent Document Processing",
        description:
          "Extract, classify, and structure key fields from PDFs, forms, and unstructured operational records.",
      },
      {
        title: "AI-Driven Business Workflows",
        description:
          "Combine reasoning steps with deterministic business rules and human review checkpoints.",
      },
    ],
    technologyAreas: [
      {
        group: "AI & Agent Engineering",
        items: [
          "Retrieval-Augmented Generation (RAG)",
          "Multi-Agent & Tool-Use Orchestration",
          "Intelligent Document Extraction",
          "Guardrails, Evaluation & API Integration",
        ],
        note: "Model providers, retrieval stores, and deployment architectures are selected based on accuracy, latency, and privacy needs.",
      },
    ],
    useCases: [
      {
        title: "Grounded Knowledge & Support Assistants",
        scenario:
          "Answer customer or employee questions accurately using your verified documentation via RAG with citation links.",
      },
      {
        title: "Automated Document Intake & Triage",
        scenario:
          "Parse incoming PDFs, invoices, or client briefs into structured JSON payloads ready for downstream systems.",
      },
      {
        title: "Coordinated Multi-Agent Research & Ops",
        scenario:
          "Run multi-step analytical or operational agent pipelines with human approval checkpoints before final actions.",
      },
    ],
    faqs: [
      {
        id: "ai-rag",
        question: "How do you prevent AI assistants from making up answers?",
        answer:
          "We use Retrieval-Augmented Generation (RAG), strict prompt and schema constraints, and clear fallback/escalation paths so responses stay grounded in your approved knowledge sources.",
      },
      {
        id: "ai-agents-safe",
        question: "How are autonomous AI agents kept reliable and controlled?",
        answer:
          "Agents are scoped to explicit tool permissions, structured validation schemas, and human-in-the-loop review checkpoints for sensitive actions.",
      },
      {
        id: "ai-integrate",
        question: "Can AI & Agent Workflows plug into our existing software?",
        answer:
          "Yes. We expose AI workflows via secure APIs or integrate them directly into your web, mobile, and business automation systems.",
      },
    ],
    ctaLabel: "Discuss Your AI & Agent Project",
    visualVariant: "ai-agent-workflows",
  },
  {
    verticalNumber: "04",
    slug: "cloud-custom-software",
    title: "Cloud & Custom Software",
    shortTitle: "Cloud & Custom Software",
    icon: "CloudCog",
    tagline: "Software engineered around your needs.",
    shortDescription:
      "We build customised software and cloud-based systems designed around your operational requirements, business objectives and growth plans.",
    heroDescription:
      "Scalable, secure and tailored solutions — enterprise software, SaaS product engineering, cloud applications, database architecture, and system modernisation.",
    introduction:
      "Generic software forces your organisation to adapt to someone else's assumptions. Global Podium Technologies engineers custom enterprise systems, SaaS products, and cloud-native applications built around your exact business rules, data models, and long-term growth plans.",
    engagementNote:
      "Engagements can be scoped as standalone projects or integrated into a broader technology roadmap.",
    problemsSolved: [
      {
        title: "Rigid Off-the-Shelf Software Limitations",
        description:
          "Build purpose-built platforms around your exact workflows, permissions, and domain terminology.",
      },
      {
        title: "Aging Legacy Applications",
        description:
          "Modernise brittle on-premise or legacy software into maintainable, cloud-ready architectures with clean APIs.",
      },
      {
        title: "Scaling & Data Architecture Bottlenecks",
        description:
          "Design structured database schemas and backend services ready for growing users, workloads, and integrations.",
      },
    ],
    solutionCategories: [
      {
        title: "Custom Enterprise Software",
        description:
          "Tailored internal and operational platforms engineered for reliability, role clarity, and longevity.",
      },
      {
        title: "SaaS Product Development",
        description:
          "End-to-end engineering for multi-tenant software products from focused MVP through scale.",
      },
      {
        title: "Cloud Application Development",
        description:
          "Resilient cloud-native applications architected for availability, security, and elastic growth.",
      },
      {
        title: "Cloud Migration & Deployment",
        description:
          "Structured transitions from legacy or local environments into modern cloud setups with minimal disruption.",
      },
      {
        title: "Database Architecture & Management",
        description:
          "Clean relational and analytical data modeling built for integrity, query efficiency, and backup readiness.",
      },
      {
        title: "Backend Systems & API Engineering",
        description:
          "High-integrity server logic, validation layers, and documented APIs powering web, mobile, and partner clients.",
      },
      {
        title: "Enterprise Resource Management",
        description:
          "Unified operational modules connecting inventory, projects, billing, and internal resource planning.",
      },
      {
        title: "Software Integration & Modernisation",
        description:
          "Refactor legacy systems and bridge siloed applications into cohesive modern architectures.",
      },
    ],
    technologyAreas: [
      {
        group: "Software & Cloud Engineering",
        items: [
          "Modular Backend & SaaS Architecture",
          "Database Design & Migration",
          "RESTful & Event-Driven APIs",
          "Cloud-Native Modernisation",
        ],
        note: "Language, cloud platform, and storage choices are tailored during Strategise to match your team and compliance requirements.",
      },
    ],
    useCases: [
      {
        title: "Bespoke SaaS Platforms",
        scenario:
          "Launch a scalable multi-tenant SaaS product with clean tenant isolation, APIs, and extensible modules.",
      },
      {
        title: "Core Operations & Resource Systems",
        scenario:
          "Consolidate fragmented internal spreadsheets into a unified custom enterprise software platform.",
      },
      {
        title: "Legacy System Cloud Migration",
        scenario:
          "Modernise aging software and migrate workloads smoothly into structured cloud environments.",
      },
    ],
    faqs: [
      {
        id: "ccs-mvp",
        question: "Can emerging ventures build a focused SaaS MVP first?",
        answer:
          "Yes. We architect SaaS and custom software modularly so you can launch core capabilities reliably first and evolve cleanly as users grow.",
      },
      {
        id: "ccs-modernise",
        question: "Can you modernise or integrate existing software instead of rebuilding everything?",
        answer:
          "Yes. During Discovery and Strategise, we evaluate what can be wrapped with modern APIs, migrated to cloud, or refactored incrementally.",
      },
      {
        id: "ccs-handover",
        question: "How is code maintainability handled for our future team?",
        answer:
          "We prioritize strong typing, clear modular boundaries, environment templates, and structured documentation.",
      },
    ],
    ctaLabel: "Discuss Your Software & Cloud Project",
    visualVariant: "cloud-custom-software",
  },
  {
    verticalNumber: "05",
    slug: "autonomous-infrastructure",
    title: "Autonomous Infrastructure",
    shortTitle: "Autonomous Infrastructure",
    icon: "ServerCog",
    tagline: "Infrastructure designed for the next generation.",
    shortDescription:
      "We help organisations move towards intelligent, scalable and self-managing technology environments through infrastructure engineering and automation.",
    heroDescription:
      "Self-managing, reliable and future-ready systems — cloud architecture, DevOps automation, CI/CD pipelines, Infrastructure as Code, containerisation, and observability.",
    introduction:
      "Modern software needs infrastructure that deploys predictably, scales under load, and surfaces health issues before users feel them. Global Podium Technologies engineers automated, observable, and resilient cloud foundations designed for high reliability and minimal manual firefighting.",
    engagementNote:
      "Engagements can be scoped as standalone projects or integrated into a broader technology roadmap.",
    problemsSolved: [
      {
        title: "Fragile Manual Deployments",
        description:
          "Eliminate error-prone manual server steps with repeatable CI/CD pipelines and Infrastructure as Code (IaC).",
      },
      {
        title: "Limited Visibility Into Production Health",
        description:
          "Gain real-time clarity into system latency, errors, and resource usage with structured monitoring and observability.",
      },
      {
        title: "Scaling & Resilience Risks",
        description:
          "Design auto-scaling, containerised architectures hardened for uptime, recovery, and security.",
      },
    ],
    solutionCategories: [
      {
        title: "Cloud Infrastructure Architecture",
        description:
          "Well-structured network, compute, and storage topologies tailored for reliability and cost clarity.",
      },
      {
        title: "DevOps & Infrastructure Automation",
        description:
          "Streamline provisioning, configuration, and release workflows with repeatable engineering automation.",
      },
      {
        title: "CI/CD Pipeline Development",
        description:
          "Automated build, test, and deployment pipelines enabling safer, faster software releases.",
      },
      {
        title: "Infrastructure as Code (IaC)",
        description:
          "Version-controlled infrastructure definitions ensuring environments remain reproducible and auditable.",
      },
      {
        title: "Containerisation & Orchestration",
        description:
          "Consistent application packaging and automated workload orchestration across environments.",
      },
      {
        title: "Monitoring & Observability",
        description:
          "Centralized logs, metrics, health checks, and actionable alerting across services.",
      },
      {
        title: "Auto-Scaling & Resource Optimisation",
        description:
          "Match compute capacity dynamically to real demand while keeping cloud spending disciplined.",
      },
      {
        title: "Reliability, Resilience & Security",
        description:
          "Fault-tolerant patterns, backup practices, least-privilege access, and hardened configurations.",
      },
    ],
    technologyAreas: [
      {
        group: "Infrastructure & Reliability Practices",
        items: [
          "Infrastructure as Code (IaC) & CI/CD",
          "Containerisation & Workload Orchestration",
          "Telemetry, Logging & Alerting",
          "Auto-Scaling & Security Hardening",
        ],
        note: "Cloud providers and tooling are aligned with your existing workloads, compliance scope, and operational preferences.",
      },
    ],
    useCases: [
      {
        title: "Zero-Guesswork Release Pipelines",
        scenario:
          "Automate testing, container builds, and staged rollouts so engineering teams ship updates confidently.",
      },
      {
        title: "Reproducible Multi-Environment Cloud Setup",
        scenario:
          "Manage development, staging, and production environments consistently through Infrastructure as Code.",
      },
      {
        title: "Proactive Observability & Auto-Scaling",
        scenario:
          "Detect anomalies early and scale workloads automatically during traffic spikes without manual intervention.",
      },
    ],
    faqs: [
      {
        id: "ai-infra-existing",
        question: "Can you automate and stabilise our existing cloud setup?",
        answer:
          "Yes. We can audit your current infrastructure, codify configurations into IaC, establish CI/CD pipelines, and improve monitoring without requiring a ground-up rewrite.",
      },
      {
        id: "ai-infra-security",
        question: "How is security addressed in Autonomous Infrastructure?",
        answer:
          "Reliability, resilience, and security are embedded across network boundaries, secret management, access controls, and automated checks.",
      },
      {
        id: "ai-infra-scale",
        question: "Is this only for large enterprises?",
        answer:
          "No. Right-sized IaC, CI/CD, and observability foundations help growing startups and mid-size teams move faster with fewer operational surprises.",
      },
    ],
    ctaLabel: "Discuss Your Infrastructure Project",
    visualVariant: "autonomous-infrastructure",
  },
];

export const SERVICES_BY_SLUG: Record<ServiceSlug, ServiceDefinition> =
  SERVICES.reduce(
    (acc, service) => {
      acc[service.slug] = service;
      return acc;
    },
    {} as Record<ServiceSlug, ServiceDefinition>
  );

export function isValidServiceSlug(value: string): value is ServiceSlug {
  return value in SERVICES_BY_SLUG;
}
