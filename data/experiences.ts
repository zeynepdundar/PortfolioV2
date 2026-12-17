export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
  /** Bullet points for the experience card. Falls back to the description's sentences. */
  highlights?: string[];
  stack?: string[];
  /** Short part-time roles, grouped together under one "Early roles" tab. */
  early?: boolean;
  logo: string;
  companyUrl: string;
  link?: {
    label: string;
    href: string;
  };
};

export const experiences: Experience[] = [
  {
    role: "Full-Stack Software Engineer",
    company: "OraxAI",
    period: "Apr 2026 – Nov 2026",
    description:
      "Architecting and delivering full-stack enterprise solutions for AI-powered logistics platform workflows. Building Quality Management Systems (QMS) and scalable customer portals using React, TypeScript, and modern frontend design systems.",
    highlights: [
      "Developed a pharmaceutical QMS with Angular and Node.js, covering document approvals, training, and role-based access.",
      "Built customer portals for logistics operations, including order creation and inventory tracking.",
      "Took ownership from requirements and interface design through implementation, testing, and deployment.",
    ],
    logo: "/logos/orax.png",
    companyUrl: "https://oraxai.com",
    stack: ["Angular", "React", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    role: "Frontend Engineer",
    company: "LINGA",
    period: "Feb 2023 – Mar 2026",
    description:
      "Built and maintained the back-office UI of a global, cloud-based restaurant operating system. Migrated large-scale legacy interfaces to Angular within a 15+ engineer Agile team spread across Canada, the US, Türkiye and India, collaborating closely with product managers and designers to deliver high-reliability features at scale.",
    highlights: [
      "Rebuilt **10+ core screens** of the back office in the AngularJS-to-Angular migration, in a 15+ engineer team spread across Canada, the US, Türkiye and India, contributing to **80% fewer UI defects** in production.",
      "Implemented role-based access and feature gating by role, account type, and subscription tier.",
      "Consolidated recurring UI patterns into **12 shared components** used across **8 modules**.",
      "Onboarded new engineers to the Angular codebase and reviewed their pull requests.",
    ],
    logo: "/logos/linga_logo.jpeg",
    companyUrl: "https://www.lingapos.com/",
    stack: ["Angular", "AngularJS", "TypeScript", "RxJS"],
  },
  {
    role: "Frontend Engineer",
    company: "Accenture",
    period: "Mar 2021 – Apr 2022",
    description:
      "Contributed to enterprise client projects for Mercedes-Benz and Roche. Built and shipped features for Mercedes-Benz's B2B e-commerce platform serving **19+ markets**. Designed accessible, reusable UI components and contributed to shared design system libraries.",
    highlights: [
      "Mercedes-Benz: built and shipped features for the B2B e-commerce platform serving **19+ markets**, in a 20-person cross-functional team.",
      "Built reusable, accessible React components for a shared Storybook design system, tested with Jest and React Testing Library and reused across the team.",
      "Roche: built a React and Electron desktop app that validates real-time lab data over MQTT, and resolved a critical data contract mismatch across the backend, frontend and IoT layers.",
    ],
    logo: "/logos/accenture_logo.jpeg",
    companyUrl: "https://www.accenture.com/us-en",
    stack: ["React", "Next.js", "TypeScript", "Storybook", "Electron"],
    link: {
      label: "Mercedes-Benz B2B Connect",
      href: "https://b2bconnect.mercedes-benz.com/de",
    },
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Renault Group",
    period: "Sep 2020 – Jan 2021",
    description:
      "Co-developed an internal HR automation platform for payroll, scheduling and performance tracking.",
    highlights: [
      "Built end-to-end features for an internal HR automation platform with Java/Spring Boot services and an AngularJS frontend.",
      "Added multilingual support to a React application used in **5 markets**.",
    ],
    logo: "/logos/renault_logo.jpeg",
    companyUrl: "https://www.renaultgroup.com/en/",
    stack: ["Java", "Spring Boot", "AngularJS", "React", "PostgreSQL"],
  },
  {
    role: "Software Engineer (Part-Time)",
    company: "VakıfBank",
    period: "Dec 2019 – Sep 2020",
    description:
      "Built a web interface that replaced command-line Oracle administration, and a stored procedure for automated emails.",
    early: true,
    logo: "/logos/vakifbank.png",
    companyUrl: "https://www.vakifbank.com.tr/",
    stack: [".NET", "Oracle"],
  },
  {
    role: "Software Engineer (Part-Time)",
    company: "Softtech",
    period: "Jun 2019 – Nov 2019",
    description:
      "Turned requirements into use cases and test cases, then automated them as BDD regression suites.",
    early: true,
    logo: "/logos/softtech_logo.jpeg",
    companyUrl: "https://softtech.com.tr/",
    stack: ["Selenium", "Cucumber"],
  },
  {
    role: "Full Stack Developer (Part-Time)",
    company: "Webbilir Consulting",
    period: "Jul 2018 – Jun 2019",
    description:
      "Built two client web apps from scratch and maintained three more, covering authentication, data modeling and deployment.",
    early: true,
    logo: "/logos/webbilir_logo.jpeg",
    companyUrl: "https://webbilir.com/",
    stack: ["Angular", ".NET", "SQL Server"],
  },
];