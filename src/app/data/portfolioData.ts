export type ProjectCategory = "all" | "web" | "mobile" | "qa";

export interface Project {
  id: number;
  title: string;
  description: string;
  category: ("web" | "mobile" | "qa")[];
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  status: string;
  accentColor: string;
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: "AutoFin — Invoice & Expense SaaS",
    description:
      "Full-stack SPA for managing client invoices, tracking payments, and generating PDF reports, backed by automated E2E UI and API test suites.",
    category: ["web", "qa"],
    tags: ["Next.js", "Tailwind CSS", "Firebase", "Selenium", "Postman"],
    liveUrl: "#",
    githubUrl: "https://github.com/predragBgd",
    status: "In Development",
    accentColor: "#E3AE57",
  },
  {
    id: 2,
    title: "TaskFlow — Cross-Platform Mobile App",
    description:
      "iOS & Android task and field-checklist mobile application built with React Native, featuring offline storage, push notifications, and REST API sync.",
    category: ["mobile", "qa"],
    tags: ["React Native", "Expo", "TypeScript", "REST API", "E2E Testing"],
    liveUrl: "#",
    githubUrl: "https://github.com/predragBgd",
    status: "Planned",
    accentColor: "#E9724C",
  },
  {
    id: 3,
    title: "QA Bug Tracker & Test Manager",
    description:
      "Lightweight test management tool enabling teams to write test cases, log execution runs (Pass/Fail), and track bug severity.",
    category: ["web", "qa"],
    tags: ["Vue 3", "JavaScript", "Tailwind CSS", "Node.js", "API Testing"],
    liveUrl: "#",
    githubUrl: "https://github.com/predragBgd",
    status: "Planned",
    accentColor: "#C0392B",
  },
  {
    id: 4,
    title: "Modern E-Commerce Store & E2E Suite",
    description:
      "Responsive online store with dynamic filtering, persistent cart state, checkout validation, and automated checkout flow tests.",
    category: ["web", "qa"],
    tags: ["React", "Tailwind CSS", "JavaScript", "Selenium", "Postman"],
    liveUrl: "#",
    githubUrl: "https://github.com/predragBgd",
    status: "Planned",
    accentColor: "#161616",
  },
];

export const skillBlocks = [
  {
    title: "Web Frontend",
    subtitle: "Modern & Responsive UI",
    bg: "bg-[#E3AE57]",
    text: "text-white",
    subText: "text-amber-50",
    items: [
      "JavaScript (ES6+) / TypeScript",
      "React & Next.js",
      "Vue.js",
      "HTML5, CSS3, Tailwind, Bootstrap",
    ],
  },
  {
    title: "Mobile Apps",
    subtitle: "iOS & Android Development",
    bg: "bg-[#E9724C]",
    text: "text-white",
    subText: "text-orange-50",
    items: [
      "React Native & Expo",
      "Cross-Platform Mobile UI",
      "Navigation & State Management",
      "Mobile API & Device Testing",
    ],
  },
  {
    title: "QA Automation",
    subtitle: "Zero-Bug Delivery",
    bg: "bg-[#161616]",
    text: "text-white",
    subText: "text-neutral-300",
    items: [
      "Selenium WebDriver (Node.js)",
      "Automated UI & E2E Suites",
      "API Testing (Postman & Scripts)",
      "Manual QA & Bug Reporting",
    ],
  },
  {
    title: "Backend & Tools",
    subtitle: "Workflow & Architecture",
    bg: "bg-white",
    text: "text-neutral-900",
    subText: "text-neutral-600",
    items: [
      "Node.js & REST APIs",
      "MySQL & Firebase",
      "Git, GitHub & CI Workflows",
      "Jira, Scrum / Agile, Figma",
    ],
  },
];

export const contactInfo = {
  email: "pecabegd@gmail.com",
  phone: "+381 60 151 2399",
  phoneHref: "tel:+381601512399",
  location: "Belgrade, Serbia",
  github: "https://github.com/predragBgd",
  githubLabel: "github.com/predragBgd",
  linkedin: "https://www.linkedin.com/in/predrag-curdic",
  linkedinLabel: "linkedin.com/in/predrag-curdic",
};
