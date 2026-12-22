export interface ExperienceRole {
  title: string;
  employmentType: string;
  period: string;
  duration?: string;
  bullets: string[];
  technologies: string[];
  icon: "code" | "layers" | "cpu" | "graduation";
  projectLink?: {
    label: string;
    href: string;
  };
}

export interface ExperienceEntry {
  id: string;
  company: string;
  location?: string;
  isCurrent?: boolean;
  badgeText?: string;
  monogram: string;
  accentColor: string;
  roles: ExperienceRole[];
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "dottangel",
    company: "Dottangel",
    isCurrent: true,
    monogram: "DA",
    accentColor: "#F97316",
    roles: [
      {
        title: "Founder and Full-Stack Developer",
        employmentType: "Founder",
        period: "Present",
        icon: "layers",
        bullets: [
          "Deliver paid client websites and web applications with React/Next.js, Node.js/Express APIs and Supabase.",
          "Own requirements, development, deployment and client communication.",
        ],
        technologies: [
          "React",
          "Next.js",
          "Node.js",
          "Express.js",
          "Supabase",
        ],
      },
    ],
  },
  {
    id: "bluestock-fintech",
    company: "Blue Stock Fintech",
    monogram: "BS",
    accentColor: "#3B82F6",
    roles: [
      {
        title: "Software Development Engineer Intern",
        employmentType: "Internship",
        period: "Feb 2026 — Mar 2026",
        icon: "code",
        bullets: [
          "Optimized React.js and Node.js applications, cutting page load times by about 20%.",
          "Designed REST APIs with JWT and RBAC for Customer, Vendor and Admin users.",
          "Found 15+ defects before release through end-to-end API testing in Postman.",
        ],
        technologies: [
          "React",
          "Node.js",
          "Express.js",
          "REST APIs",
          "JWT",
          "RBAC",
        ],
      },
    ],
  },
  {
    id: "ct-university",
    company: "CT University",
    location: "Punjab, India",
    badgeText: "Academic Project",
    monogram: "CT",
    accentColor: "#818CF8",
    roles: [
      {
        title: "Software Development Intern",
        employmentType: "Internship",
        period: "Jul 2026 — Aug 2026",
        icon: "graduation",
        projectLink: {
          label: "CO-PO Attainment Calculator",
          href: "https://github.com/Rohit-Setia/CO-PO_Attainment-Calculator",
        },
        bullets: [
          "Built a CO-PO Attainment Calculator with React, Express.js, MySQL and JWT, covering question-paper creation, evaluation and automated result generation.",
          "Presented the completed system to the Vice Chancellor.",
        ],
        technologies: [
          "React",
          "Express.js",
          "MySQL",
          "Recharts",
          "ExcelJS",
          "Tailwind CSS",
          "JWT",
        ],
      },
    ],
  },
  {
    id: "solitaire-infosys",
    company: "Solitaire Infosys",
    location: "Mohali, Punjab",
    monogram: "SI",
    accentColor: "#00BCFE",
    roles: [
      {
        title: "AI/ML Intern",
        employmentType: "Internship",
        period: "Jul 2025 — Aug 2025",
        icon: "cpu",
        projectLink: {
          label: "Disease Prediction",
          href: "https://github.com/Shar236/Diseases",
        },
        bullets: [
          "Built feature pipelines from 10,000+ records with Pandas and NumPy.",
          "Trained and tuned Scikit-learn disease prediction models, reaching 85%+ accuracy.",
        ],
        technologies: ["Python", "Scikit-learn", "Flask", "Pandas", "NumPy"],
      },
    ],
  },
];
