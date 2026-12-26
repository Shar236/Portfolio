export interface StackItem {
  name: string;
  iconKey?: string;
}

export interface StackCategory {
  index: string;
  category: string;
  items: StackItem[];
}

export const stackCategories: StackCategory[] = [
  {
    index: "01",
    category: "Languages",
    items: [
      { name: "JavaScript (ES6+)", iconKey: "javascript" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "Python", iconKey: "python" },
      { name: "Java" },
      { name: "C++", iconKey: "cpp" },
      { name: "SQL", iconKey: "sql" },
    ],
  },
  {
    index: "02",
    category: "Frontend",
    items: [
      { name: "React.js", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "HTML5", iconKey: "html" },
      { name: "CSS3", iconKey: "css" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Responsive Design" },
    ],
  },
  {
    index: "03",
    category: "Backend & APIs",
    items: [
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Express.js", iconKey: "express" },
      { name: "REST API Design" },
      { name: "MVC" },
      { name: "WebSockets" },
      { name: "JWT" },
      { name: "RBAC" },
    ],
  },
  {
    index: "04",
    category: "Databases",
    items: [
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Supabase" },
      { name: "Prisma ORM" },
    ],
  },
  {
    index: "05",
    category: "Cloud & DevOps",
    items: [
      { name: "AWS (EC2, S3)", iconKey: "aws" },
      { name: "Docker", iconKey: "docker" },
      { name: "Linux", iconKey: "linux" },
      { name: "Git", iconKey: "git" },
      { name: "GitHub Actions", iconKey: "githubactions" },
      { name: "CI/CD" },
      { name: "Vercel", iconKey: "vercel" },
    ],
  },
  {
    index: "06",
    category: "Data & CS Core",
    items: [
      { name: "Pandas", iconKey: "pandas" },
      { name: "NumPy", iconKey: "numpy" },
      { name: "Scikit-learn", iconKey: "scikitlearn" },
      { name: "DSA" },
      { name: "OOP" },
      { name: "DBMS" },
      { name: "OS" },
      { name: "Computer Networks" },
      { name: "System Design" },
    ],
  },
];
