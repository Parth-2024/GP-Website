/** The site's own address: set by hand once there is a domain, otherwise Vercel's, otherwise this computer. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

/** Company facts. Source: Company Doc/Global_Podium_Technologies_Brochure.pdf */
export const SITE = {
  name: "Global Podium Technologies",
  shortName: "GP Tech",
  group: "A Global Podium Group Company",
  tagline: "Build What Moves Tomorrow.",
  url,
  description:
    "Global Podium Technologies (GP Tech) helps businesses, organisations and emerging ventures build, automate and scale: web and apps, business automation, AI and agent workflows, cloud and custom software, and autonomous infrastructure.",
  leader: { name: "Karan Maloo", role: "Founder & Chief Executive Officer" },
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "karan.m@globalpodiumllp.in",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 70147 53889",
  /** Shown only when set. */
  address: process.env.NEXT_PUBLIC_OFFICE_LOCATION || "",
  social: [
    { name: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "" },
    { name: "GitHub", href: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "" },
    { name: "X", href: process.env.NEXT_PUBLIC_SOCIAL_X || "" },
  ].filter((link) => link.href),
};

export const NAV = [
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Use cases", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const PILLARS = [
  { title: "Build", description: "Digital products and software engineered around real needs." },
  { title: "Automate", description: "Connected workflows that reduce repetitive work." },
  { title: "Intelligence", description: "AI-enabled systems for better experiences and decisions." },
  { title: "Scale", description: "Cloud-ready foundations designed to grow." },
];

export const REASONS = [
  { title: "Business-first thinking", description: "Technology aligned to measurable business value." },
  { title: "Tailored solutions", description: "Built around your requirements, not generic templates." },
  { title: "Innovation-led execution", description: "Modern tools applied to practical challenges." },
  { title: "Scalable foundations", description: "Designed to evolve as your needs grow." },
];
