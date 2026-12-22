export interface SocialTile {
  id: string;
  label: string;
  handle: string;
  href: string;
  bgClass: string;
  textClass: string;
  external?: boolean;
}

export const profile = {
  brand: "Sharvan.",
  name: "Sharvan Kumar",
  shortName: "Sharvan",
  title: "Full-Stack AI Engineer | Forward Deployed Engineer",
  location: "India",
  greeting: "Hey, I'm",
  tagline: "Building web applications, SaaS products & digital experiences.",
  cyclingTaglines: [
    "Building web apps & SaaS products",
    "Turning ideas into digital products",
    "Engineering full-stack systems",
  ],
  email: "sharvandev28@gmail.com",
  github: "https://github.com/Shar236",
  githubHandle: "@Shar236",
  linkedin: "https://linkedin.com/in/sharvankumar236",
  linkedinHandle: "in/sharvankumar236",
  leetcode: "https://leetcode.com/u/Sharvan236/",
  leetcodeHandle: "u/Sharvan236",
  x: "https://twitter.com/sharvan_7x",
  xHandle: "@sharvan_7x",
  education: {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "CT University",
    location: "Ludhiana",
    period: "2023 – 2027",
    sgpa: "8.5/10",
  },
  availability: "Open to collaboration and engineering roles",
  photo: "/images/pic 2.webp",
  resumePdf: "/resume/Sharvan_Kumar_Resume.pdf",
  resumeSummary:
    "Full-stack developer building web applications with React, Next.js, Node.js and TypeScript, with applied machine learning experience in Python. Founder of Dottangel, a web agency delivering paid client projects and owning work from requirements to deployment. Built a university assessment platform presented to the Vice Chancellor.",
  achievements: [
    "1st Place Winner — Hack-the-Block Hackathon (ICP)",
    "Top 5 Finalist — IN University Hackathon",
    "Participated in 4+ national 24-hour hackathons",
    "NCC Certificate holder",
    "Presented CO-PO Attainment Calculator to CT University Vice Chancellor",
  ],
};

export const socialTiles: SocialTile[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@Shar236",
    href: "https://github.com/Shar236",
    bgClass: "bg-[#181717] dark:bg-[#181717] border border-white/10",
    textClass: "text-white",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "sharvankumar236",
    href: "https://linkedin.com/in/sharvankumar236",
    bgClass: "bg-[#0A66C2]",
    textClass: "text-white",
    external: true,
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "Sharvan236",
    href: "https://leetcode.com/u/Sharvan236/",
    bgClass: "bg-[#FFA116]",
    textClass: "text-[#111111]",
    external: true,
  },
  {
    id: "x",
    label: "X",
    handle: "@sharvan_7x",
    href: "https://twitter.com/sharvan_7x",
    bgClass: "bg-black border border-white/10",
    textClass: "text-white",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    handle: "sharvandev28@gmail.com",
    href: "mailto:sharvandev28@gmail.com",
    bgClass: "bg-[#2563EB]",
    textClass: "text-white",
    external: false,
  },
  {
    id: "resume",
    label: "Résumé",
    handle: "View & Download PDF",
    href: "/resume",
    bgClass: "bg-foreground",
    textClass: "text-background",
    external: false,
  },
];
