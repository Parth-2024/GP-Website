/**
 * Centralized company identity, verified brochure profile, and configuration.
 * Official details sourced from Company Doc/Global_Podium_Technologies_Brochure.pdf.
 */
export const SITE_CONFIG = {
  companyName: "Global Podium Technologies",
  parentGroup: "A Global Podium Group Company",
  brandName: "GP Tech",
  shortMark: "GP TECH",
  tagline: "Build What Moves Tomorrow.",
  pillarsLine: "BUILD | AUTOMATE | INNOVATE | SCALE",
  supportingStatement:
    "A technology partner for ideas ready to move forward — helping businesses, organisations and emerging ventures build, automate and scale through modern technology.",
  logo: {
    src: "/logo/gp-tech-logo.jpeg",
    alt: "Global Podium Technologies (GP Tech) emblem logo",
    width: 560,
    height: 560,
  },
  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
    defaultTitle:
      "GP Tech | Global Podium Technologies – Build What Moves Tomorrow",
    defaultDescription:
      "Global Podium Technologies (GP Tech) helps businesses, organisations and emerging ventures build, automate and scale across Web & App Development, Business Automation, AI & Agent Workflows, Cloud & Custom Software, and Autonomous Infrastructure.",
  },
  leadership: {
    name: "Karan Maloo",
    role: "Founder & Chief Executive Officer",
    organization: "Global Podium Technologies",
  },
  contact: {
    email: {
      value:
        process.env.NEXT_PUBLIC_CONTACT_EMAIL || "karan.m@globalpodiumllp.in",
      placeholderLabel: "karan.m@globalpodiumllp.in",
    },
    phone: {
      value: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 70147 53889",
      placeholderLabel: "+91 70147 53889",
    },
    location: {
      value: process.env.NEXT_PUBLIC_OFFICE_LOCATION || "",
      placeholderLabel: "Office location placeholder — update in site config",
    },
    consultationTimezone: "Asia/Kolkata (IST)",
    businessHoursNote:
      "Consultation windows: 10:00 AM – 06:00 PM IST (by appointment request)",
  },
  socialLinks: [
    {
      name: "LinkedIn",
      href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
      placeholderLabel: "LinkedIn profile URL (pending configuration)",
    },
    {
      name: "GitHub",
      href: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "",
      placeholderLabel: "GitHub organization URL (pending configuration)",
    },
    {
      name: "X (Twitter)",
      href: process.env.NEXT_PUBLIC_SOCIAL_X || "",
      placeholderLabel: "X profile URL (pending configuration)",
    },
  ],
  copyrightNotice: `© ${new Date().getFullYear()} Global Podium Technologies (GP Tech). A Global Podium Group Company. All rights reserved.`,
} as const;

export const HERO_CONTENT = {
  eyebrow: "Global Podium Technologies",
  headline: "Technology Partner for a Smarter Tomorrow.",
  supportingText:
    "A technology partner for ideas ready to move forward — bringing together software engineering, artificial intelligence, intelligent automation and cloud infrastructure.",
  pillars: ["BUILD", "AUTOMATE", "INNOVATE", "SCALE"],
  primaryCta: {
    label: "Explore Our Services",
    href: "/services",
  },
  secondaryCta: {
    label: "Schedule a Consultation",
    href: "/schedule-consultation",
  },
};

export const COMPANY_INTRO_CONTENT = {
  eyebrow: "About Global Podium Technologies",
  heading: "Technology With a Purpose.",
  paragraphs: [
    "Global Podium Technologies is a technology and digital solutions company helping businesses, organisations and emerging ventures build, automate and scale through modern technology.",
    "We bring together software engineering, artificial intelligence, intelligent automation and cloud infrastructure to create solutions that simplify operations, improve efficiency and unlock new possibilities.",
  ],
  fourPillars: [
    {
      title: "BUILD",
      description: "Digital products and software engineered around real needs.",
    },
    {
      title: "AUTOMATE",
      description: "Connected workflows that reduce repetitive work.",
    },
    {
      title: "INTELLIGENCE",
      description: "AI-enabled systems for better experiences and decisions.",
    },
    {
      title: "SCALE",
      description: "Cloud-ready foundations designed to grow.",
    },
  ],
  linkLabel: "Learn About GP Tech",
  linkHref: "/about",
};

export const WHY_CHOOSE_VALUES = [
  {
    id: "business-first-thinking",
    title: "Business-First Thinking",
    description: "Technology aligned to measurable business value.",
    iconName: "Target" as const,
  },
  {
    id: "tailored-solutions",
    title: "Tailored Solutions",
    description: "Built around your requirements, not generic templates.",
    iconName: "SlidersHorizontal" as const,
  },
  {
    id: "innovation-led-execution",
    title: "Innovation-Led Execution",
    description: "Modern tools applied to practical challenges.",
    iconName: "Lightbulb" as const,
  },
  {
    id: "scalable-foundations",
    title: "Scalable Foundations",
    description: "Designed to evolve as your needs grow.",
    iconName: "Layers" as const,
  },
];

export const ABOUT_PAGE_CONTENT = {
  heroTitle: "Technology With a Purpose.",
  heroSubtitle:
    "Global Podium Technologies is a technology and digital solutions company helping businesses, organisations and emerging ventures build, automate and scale through modern technology.",
  introduction: [
    "We bring together software engineering, artificial intelligence, intelligent automation and cloud infrastructure to create solutions that simplify operations, improve efficiency and unlock new possibilities.",
    "From a focused business website to a connected AI-enabled operating environment, we help bring the pieces together—scoping engagements as standalone projects or integrating them into a broader technology roadmap.",
  ],
  vision: {
    title: "Our Vision",
    statement:
      "Build technology that doesn't just solve today's problems, but creates tomorrow's possibilities.",
    approachNote:
      "We approach every engagement with curiosity, practical thinking and a focus on outcomes—aligning the right technology with the right business objective.",
  },
  approachPillars: [
    {
      title: "Outcome-Driven Curiosity",
      description:
        "We begin every engagement with curiosity, practical thinking, and clarity on the business objective before choosing tools or architecture.",
    },
    {
      title: "Connected Technology Ecosystem",
      description:
        "Because GP Tech spans web & app platforms, business automation, AI agents, custom cloud software, and autonomous infrastructure, every layer works together.",
    },
    {
      title: "Standalone or Roadmap-Integrated",
      description:
        "Engagements can be scoped as focused standalone builds or integrated seamlessly into a broader multi-phase technology roadmap.",
    },
  ],
  editableCompanyPlaceholders: [
    {
      label: "Office Location & Registered Address",
      status: "Pending Configuration",
      note: "Add official street address or city in src/data/site.ts or NEXT_PUBLIC_OFFICE_LOCATION when ready for public listing.",
    },
    {
      label: "Official Social Media Profiles",
      status: "Pending Configuration",
      note: "Configure NEXT_PUBLIC_SOCIAL_LINKEDIN, NEXT_PUBLIC_SOCIAL_GITHUB, and NEXT_PUBLIC_SOCIAL_X once links are finalized.",
    },
  ],
};
