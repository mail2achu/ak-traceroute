// ============================================================
//  EDIT THIS FILE — everything about you lives here.
//  Lines marked CHECK were filled in from public listings — confirm them.
//  Lines marked TODO still need your input.
// ============================================================

export const profile = {
  name: "Achyuth Kalyan A P",
  shortName: "Achyuth",
  role: "Associate Solution Architect · Cloud, AI & Security",
  location: "Bengaluru, India", // CHECK
  headline: "From network security to cloud and AI architecture.",
  intro:
    "I'm a solution architect at Blue Mantis with a decade of hands-on networking and security behind me, now designing cloud and AI solutions. Here I share what I learn on the job and on the way to each certification.",
  aboutParagraphs: [
    "I'm an Associate Solution Architect at Blue Mantis, where I design security and network solutions for customers. Before that I worked as a Senior Security Engineer there, after starting my career in technical support.", // CHECK
    "My career started in networking with the CCNA, then moved into firewalls and security with Check Point and Fortinet. Today I combine that foundation with cloud (Google Cloud, AWS, Azure), enterprise architecture (TOGAF) and AI to design solutions that are secure from the network up.", // CHECK — make this sound like you
    "I'm always open to connecting with people in network security, cloud and solution architecture.", // TODO
  ],
  photo: "/profile.svg", // TODO — drop your photo in /public (e.g. /profile.jpg)
  email: "", // TODO — optional; leave "" to hide
  links: {
    linkedin: "https://www.linkedin.com/in/achyuth-kalyan-a-p-59a96770",
    github: "", // TODO — optional; leave "" to hide
  },
};

export const skillGroups: Record<string, string[]> = {
  // CHECK — based on your role and certifications
  "Architecture": ["Solution Architecture", "Enterprise Architecture (TOGAF)", "Pre-sales Design"],
  "Cloud & AI": ["Google Cloud", "AWS", "Azure", "Azure AI", "AWS AI"],
  "Security": ["Network Security", "Fortinet FortiGate", "Check Point", "Firewall Policy"],
  "Networking": ["Routing & Switching", "Cisco", "Meraki", "VPN"],
};
export const skills: string[] = Object.values(skillGroups).flat();

export type TimelineEntry = {
  date: string; // e.g. "Nov 2025"
  type: "Role" | "Certification" | "Education" | "Milestone";
  title: string;
  org?: string;
  description: string;
  badge?: string; // image path in /public/badges, e.g. "/badges/ccnp.png"
  verifyUrl?: string; // Credly / Cisco / Fortinet / Palo Alto verification link
  postUrl?: string; // link to a blog post about it
};

// Newest first. Add certifications here with type: "Certification" —
// they then show up on the home page, the Certifications page and the About timeline.
//
// Example:
// {
//   date: "Aug 2024",
//   type: "Certification",
//   title: "Palo Alto Networks Certified Network Security Engineer (PCNSE)",
//   org: "Palo Alto Networks",
//   description: "How you prepared and what it took.",
//   badge: "/badges/pcnse.png",
//   verifyUrl: "https://www.credly.com/badges/...",
// },
export const timeline: TimelineEntry[] = [
  {
    date: "Present", // TODO — start month & year
    type: "Role",
    title: "Associate Solution Architect",
    org: "Blue Mantis",
    description: "Designing security and network solutions for customers. TODO — add one line on scope or impact.",
  },
  {
    date: "Earlier", // TODO — dates
    type: "Role",
    title: "Senior Security Engineer",
    org: "Blue Mantis",
    description: "Network security engineering for managed-services customers. TODO — add one line on scope or impact.",
  },
  {
    date: "Earlier", // TODO — dates
    type: "Role",
    title: "Support Engineer",
    org: "TODO — company",
    description: "TODO — what you worked on.",
  },
  {
    date: "TODO", // year
    type: "Education",
    title: "Bachelor of Technology (B.Tech.)",
    org: "TODO — university name",
    description: "TODO — branch, e.g. Electronics & Communication.",
  },
];

// ============================================================
//  CERTIFICATIONS — shown as a badge grid grouped by category.
//  Paste each credential link into `url` (Credly, Microsoft Learn, etc.)
//  and the badge becomes clickable. Add a logo image with `badge`.
// ============================================================
export type CertGroup = "AI & Architecture" | "Cloud" | "Security" | "Networking";
export type Certification = {
  name: string;
  short: string; // text shown inside the badge
  issuer: string;
  group: CertGroup;
  status: "Active" | "Earlier" | "Planned";
  issued?: string;
  expires?: string;
  credentialId?: string;
  url?: string; // TODO — credential URL
  badge?: string; // optional image in /public/badges
  color: string; // badge colour
};

export const certGroups: CertGroup[] = ["AI & Architecture", "Cloud", "Security", "Networking"];

export const certifications: Certification[] = [
  // AI & Architecture
  { name: "Microsoft Certified: Azure AI Fundamentals", short: "AI-900", issuer: "Microsoft", group: "AI & Architecture", status: "Active", issued: "Jul 2026", credentialId: "63765EBA111F1404", url: "", color: "#0f6cbd" },
  { name: "AWS Certified AI Practitioner", short: "AIF", issuer: "Amazon Web Services", group: "AI & Architecture", status: "Active", issued: "Sep 2025", expires: "Sep 2028", url: "", color: "#c45500" },
  { name: "TOGAF Enterprise Architecture Practitioner", short: "TOGAF", issuer: "The Open Group", group: "AI & Architecture", status: "Active", issued: "Jun 2025", credentialId: "191723", url: "", color: "#1f5f8b" },
  { name: "Microsoft Azure AI Engineer Associate", short: "AI-102", issuer: "Microsoft", group: "AI & Architecture", status: "Planned", color: "#0f6cbd" },
  // Cloud
  { name: "Google Cloud Associate Cloud Engineer", short: "ACE", issuer: "Google Cloud", group: "Cloud", status: "Active", issued: "Feb 2024", expires: "Feb 2027", credentialId: "95144326", url: "", color: "#1a73e8" },
  // Security
  { name: "Fortinet Certified Associate Cybersecurity", short: "FCA", issuer: "Fortinet", group: "Security", status: "Earlier", issued: "Mar 2024", expires: "Mar 2026", credentialId: "2673251191AK", url: "", color: "#c8102e" },
  { name: "Fortinet Certified Fundamentals Cybersecurity", short: "FCF", issuer: "Fortinet", group: "Security", status: "Earlier", issued: "Mar 2024", expires: "Mar 2026", credentialId: "9417679977AK", url: "", color: "#c8102e" },
  { name: "Check Point Certified Security Administrator (CCSA) R80", short: "CCSA", issuer: "Check Point", group: "Security", status: "Earlier", issued: "Dec 2018", url: "", color: "#b0006e" },
  // Networking
  { name: "Cisco Certified Meraki Network Operator (CMNO)", short: "CMNO", issuer: "Cisco Meraki", group: "Networking", status: "Earlier", issued: "Sep 2017", url: "", color: "#2b8a3e" },
  { name: "CCNA Routing & Switching", short: "CCNA", issuer: "Cisco", group: "Networking", status: "Earlier", issued: "Dec 2015", expires: "Dec 2018", credentialId: "12523540", url: "", color: "#0a6e8a" },
];
