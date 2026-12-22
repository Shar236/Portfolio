export type ProjectSandboxKey = "copo" | "logic-looper" | "disease";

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
    shortTag: "Pearson Partner Voucher Platform",
    description:
      "Custom rebuild of a WordPress/WooCommerce exam voucher platform with an admin dashboard for inventory, orders, customers, content and campaigns. Serves B2B2C and B2C customers across India with vouchers for PTE, IELTS, TOEFL, GRE, Duolingo and OET, supported by on-page and technical SEO.",
    technologies: [
      "Next.js 14",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Razorpay",
      "Automated Dispatch API",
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
      "Full-stack Outcome-Based Education (OBE) platform built for institutional NBA/NAAC accreditation workflows. Supports up to 30 dynamic Course Outcomes, role-based access control, CO-PO/PSO articulation matrices, question-wise & direct CO marks entry, Recharts analytics, and ExcelJS formula exports. Presented to CT University's Vice Chancellor.",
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
    id: "logic-looper",
    title: "Logic Looper",
    year: "2026",
    category: "Daily Puzzle Engine",
    shortTag: "Seeded 365-Day Logic Game",
    description:
      "Daily logic puzzle application engineered for 365-day engagement with minimal server dependency. Uses deterministic date-seeded generation to deliver rotating 4x4 Number Matrix and Sequence Solver puzzles, storing streaks, timers, and activity heatmaps offline via IndexedDB and Redux Toolkit.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Redux Toolkit",
      "Framer Motion",
      "IndexedDB",
      "Tailwind CSS 4",
    ],
    monogram: "LL",
    accentColor: "#00a544",
    repoUrl: "https://github.com/Shar236/Daily-Puzzle-Logic-Game",
    sandboxKey: "logic-looper",
    defaultOpen: false,
  },
  {
    id: "disease-prediction",
    title: "Disease Prediction",
    year: "2025",
    category: "Machine Learning · Flask API",
    shortTag: "Symptom Classifier Engine",
    description:
      "Symptom-based disease prediction engine built during the Solitaire Infosys AI/ML internship. Trains a 100-estimator Scikit-learn RandomForestClassifier over 133 severity-weighted symptoms covering 41 conditions, paired with Pandas preprocessing, LabelEncoder serialization, and a Flask REST API returning descriptions and precautions.",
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
    shortTag: "MSME Invoice Liquidity",
    description:
      "MSME invoice financing platform designed to give businesses faster access to working capital through verified digital invoices. Includes REST APIs for invoices, authentication and transactions, with blockchain-based invoice verification.",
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
    shortTag: "NFT Minting and Exchange",
    description:
      "NFT marketplace built with wallet authentication and smart contracts for minting, buying and selling digital assets. Won 1st place among 50+ competing teams at Hack-the-Block.",
    technologies: ["React", "Smart Contracts", "Web3", "Blockchain"],
    monogram: "NFT",
    accentColor: "#8B5CF6",
    repoUrl: "https://github.com/Shar236/ChainVerseNexus",
    defaultOpen: false,
  },
];
