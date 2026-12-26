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
    id: "ct-university",
    company: "CT University",
    location: "Ludhiana, Punjab",
    badgeText: "Academic Project",
    monogram: "CT",
    accentColor: "#818CF8",
    roles: [
      {
        title: "Software Development Intern",
        employmentType: "Internship",
        period: "Jul 2026 – Aug 2026",
        icon: "graduation",
        projectLink: {
          label: "CO-PO Attainment Calculator",
          href: "https://github.com/Rohit-Setia/CO-PO_Attainment-Calculator",
        },
        bullets: [
          "Built the CO-PO Attainment Calculator (outcome-based assessment system) with React, Express.js, MySQL and JWT authentication.",
          "Delivered the workflow from question-paper creation to evaluation and automated results, replacing paper-based processes university-wide; presented it to the Vice Chancellor.",
        ],
        technologies: [
          "React",
          "Express.js",
          "MySQL",
          "JWT",
          "Recharts",
          "ExcelJS",
          "Tailwind CSS",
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
        title: "SDE Intern",
        employmentType: "Internship",
        period: "Feb 2026 – Mar 2026",
        icon: "code",
        bullets: [
          "Optimized full-stack React.js and Node.js applications, cutting page load times by ~20%.",
          "Designed REST APIs with JWT and RBAC for Customer, Vendor and Admin roles.",
          "Ran end-to-end API testing in Postman, catching 15+ defects before release.",
        ],
        technologies: [
          "React.js",
          "Node.js",
          "Express.js",
          "REST APIs",
          "JWT",
          "RBAC",
          "Postman",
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
        title: "AI & Machine Learning Intern",
        employmentType: "Internship",
        period: "Jul 2025 – Aug 2025",
        icon: "cpu",
        projectLink: {
          label: "Disease Prediction",
          href: "https://github.com/Shar236/Diseases",
        },
        bullets: [
          "Cleaned 10,000+ records with Pandas and NumPy and built feature pipelines.",
          "Trained Scikit-learn models for symptom-based disease prediction, reaching 85%+ accuracy.",
        ],
        technologies: ["Python", "Scikit-learn", "Flask", "Pandas", "NumPy"],
      },
    ],
  },
];
