export const navLinks = [
  { label: "About", href: "#about", id: "about" },
  { label: "Capabilities", href: "#capabilities", id: "capabilities" },
  { label: "Minerals", href: "#minerals", id: "minerals" },
  { label: "Global Track Record", href: "#track-record", id: "track-record" },
  { label: "Leadership & Advisors", href: "#leadership", id: "leadership" },
  { label: "Clients", href: "#clients", id: "clients" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export type NavLink = (typeof navLinks)[number];
