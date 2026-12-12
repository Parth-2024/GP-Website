import { NavItem } from "@/types";

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "About Us", href: "/about" },
  { label: "Our Work", href: "/portfolio" },
  { label: "Our Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services Overview", href: "/services" },
  { label: "Our Work", href: "/portfolio" },
  { label: "Our Process", href: "/process" },
  { label: "Contact", href: "/contact" },
  { label: "Schedule a Consultation", href: "/schedule-consultation" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];
