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
  title: "Software Development Engineer Intern | Full-Stack Developer",
  location: "India",
  phone: "+91 7973574376",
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
    degree: "B.Tech, Computer Science Engineering",
    institution: "CT University, Ludhiana",
    location: "Punjab, India",
    period: "2023 – 2027",
    sgpa: "8.5/10",
  },
  availability: "Open to SWE internships & full-stack roles",
  photo: "/images/pic2.webp",
  resumePdf: "/resume/Sharvan_Kumar_Resume.pdf",
  resumeSummary:
    "Final-year B.Tech CSE student and full-stack developer building web applications with React.js, Next.js, TypeScript, Node.js and Express.js. Experienced with REST APIs, SQL/NoSQL databases and data pipelines; won 1st place among 50+ teams at a hackathon.",
  achievements: [
    "1st Place, Hack-the-Block (50+ teams); Top 5 Finalist, IN University Hackathon; 4+ national 24-hour hackathons.",
    "Active in ICP Hub and Tech Verse Club; NCC Certificate holder.",
    "Presented the university-wide CO-PO Attainment Calculator to CT University's Vice Chancellor.",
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
