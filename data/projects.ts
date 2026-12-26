export type ProjectSandboxKey = "copo" | "disease";

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: string;
  shortTag: string;
  description: string;
  technologies: string[];
  screenshot?: string;
  fallbackScreenshot?: string;
  logo?: string;
  monogram: string;
  accentColor: string;
  liveUrl?: string;
  repoUrl?: string;
  sandboxKey?: ProjectSandboxKey;
  defaultOpen?: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: "apex-vouchers",
    title: "Apex Vouchers",
    year: "2026",
    category: "Ecommerce & Fintech",
    shortTag: "Exam-Voucher E-Commerce Platform",
    description:
      "Leading a custom MERN rebuild of a WordPress/WooCommerce exam-voucher store selling PTE, IELTS, TOEFL, GRE, and other vouchers. Building an admin dashboard for inventory, orders, customers, CMS, SEO, and campaigns while improving technical SEO.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Next.js",
      "Tailwind CSS",
    ],
    screenshot: "/images/projects/apex-vouchers.webp",
    logo: "/images/brands/apex-vouchers.png",
    monogram: "AV",
    accentColor: "#fe6e00",
    liveUrl: "https://apexvouchers.com/",
    defaultOpen: true,
  },
  {
    id: "co-po-attainment-calculator",
    title: "CO-PO Attainment Calculator",
    year: "2026",
    category: "OBE Analytics · Internship",
    shortTag: "Academic Outcome Analytics",
    description:
      "Full-stack Outcome-Based Education (OBE) assessment platform built with React, Express.js, MySQL, and JWT authentication. Delivered the workflow from question-paper creation to evaluation and automated result generation, replacing paper-based processes university-wide; presented to CT University's Vice Chancellor.",
    technologies: [
      "React 19",
      "Express 5",
      "MySQL",
      "Tailwind CSS",
      "Recharts",
      "ExcelJS",
      "JWT",
    ],
    monogram: "CO",
    accentColor: "#818CF8",
    repoUrl: "https://github.com/Rohit-Setia/CO-PO_Attainment-Calculator",
    sandboxKey: "copo",
    defaultOpen: true,
  },
  {
    id: "g3b-education",
    title: "G3B Education",
    year: "2026",
    category: "EdTech Platform",
    shortTag: "Study Abroad & Admissions",
    description:
      "Full-stack production web platform and secure admin dashboard for G3B Education built with React 19, Vite, and an Express + Supabase PostgreSQL REST API. Powers study-abroad pathways, career counselling routes, student assessment flows, enquiries, and content management.",
    technologies: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Express",
      "Supabase",
      "PostgreSQL",
    ],
    screenshot: "/images/projects/g3b-education.png",
    monogram: "G3",
    accentColor: "#00a5ef",
    liveUrl: "https://www.g3beducation.com/",
    repoUrl: "https://github.com/Shar236/G3B",
    defaultOpen: true,
  },
  {
    id: "passion-maths-study",
    title: "Passion Maths Study",
    year: "2026",
    category: "NCERT Learning CMS",
    shortTag: "Bilingual Math Platform",
    description:
      "Database-driven NCERT Mathematics platform for Classes 6–12 providing chapter-wise and exercise-wise step-by-step solutions in Hindi, English, and mixed formats. Backed by MongoDB and a full CMS with KaTeX math rendering, TipTap rich editing, TOTP 2FA admin auth, and dynamic SEO sitemaps.",
    technologies: [
      "React 19",
      "Tailwind CSS 4",
      "KaTeX",
      "TanStack Query",
      "Node.js",
      "Express 5",
      "MongoDB",
    ],
    screenshot: "/images/projects/passion-maths-study.png",
    logo: "/images/brands/pms.png",
    monogram: "PM",
    accentColor: "#b83a2e",
    liveUrl: "https://passionmathstudy.in/",
    repoUrl: "https://github.com/passionmathsstudyofficial-coder/PMS",
    defaultOpen: false,
  },
  {
    id: "disease-prediction",
    title: "Disease Prediction",
    year: "2025",
    category: "Machine Learning · Flask API",
    shortTag: "Symptom Classifier Engine",
    description:
      "Symptom-based disease prediction engine built during the Solitaire Infosys AI/ML internship. Cleaned 10,000+ records with Pandas and NumPy, built feature pipelines, and trained Scikit-learn classification models reaching 85%+ accuracy, served via a Flask REST API.",
    technologies: ["Python", "Flask", "Scikit-learn", "Pandas", "NumPy"],
    monogram: "DP",
    accentColor: "#3B82F6",
    repoUrl: "https://github.com/Shar236/Diseases",
    sandboxKey: "disease",
    defaultOpen: false,
  },
  {
    id: "techverse-ct-university",
    title: "Techverse CT University",
    year: "2025",
    category: "University Tech Portal",
    shortTag: "Hackathon & Club Hub",
    description:
      "Dark-mode community portal and hackathon management hub for CT University's flagship engineering club. Supports Code Crafter hackathon registrations, multi-member team coordination, event schedules, and live campus announcements.",
    technologies: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "REST APIs",
    ],
    screenshot: "/images/projects/techverse-ct-university.webp",
    logo: "/images/brands/techverse.png",
    monogram: "TV",
    accentColor: "#00bcfe",
    liveUrl: "https://techverse.ctuniversity.in/",
    defaultOpen: false,
  },
  {
    id: "jane-trade",
    title: "Jane Trade",
    year: "2026",
    category: "Fintech · Web3",
    shortTag: "Blockchain Invoice Financing",
    description:
      "MSME invoice financing platform built with secure REST APIs for invoices, authentication, and transactions alongside blockchain-based invoice verification.",
    technologies: ["React", "Node.js", "REST APIs", "Web3", "Tailwind CSS"],
    screenshot: "/images/projects/jane-trade-card.jpg",
    monogram: "JT",
    accentColor: "#a685ff",
    liveUrl: "https://jane-trade.vercel.app/",
    defaultOpen: false,
  },
  {
    id: "nft-exchange-marketplace",
    title: "NFT Exchange Marketplace",
    year: "2026",
    category: "Blockchain Marketplace",
    shortTag: "1st Place · Hack-the-Block",
    description:
      "Decentralized NFT marketplace enabling minting, buying, and selling of digital assets with wallet authentication and smart contracts. Won 1st place among 50+ competing teams at Hack-the-Block.",
    technologies: ["React", "Smart Contracts", "Web3", "Blockchain"],
    monogram: "NFT",
    accentColor: "#8B5CF6",
    repoUrl: "https://github.com/Shar236/ChainVerseNexus",
    defaultOpen: false,
  },
];
