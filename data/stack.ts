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
      { name: "JavaScript", iconKey: "javascript" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "Python", iconKey: "python" },
      { name: "C++", iconKey: "cpp" },
      { name: "Java" },
      { name: "SQL", iconKey: "sql" },
    ],
  },
  {
    index: "02",
    category: "Frontend",
    items: [
      { name: "React", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "HTML", iconKey: "html" },
      { name: "CSS", iconKey: "css" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
    ],
  },
  {
    index: "03",
    category: "Backend & Database",
    items: [
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Express.js", iconKey: "express" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "Supabase" },
      { name: "Prisma ORM" },
      { name: "REST APIs" },
      { name: "FastAPI" },
      { name: "Flask" },
      { name: "WebSockets" },
    ],
  },
  {
    index: "04",
    category: "Infrastructure",
    items: [
      { name: "Docker", iconKey: "docker" },
      { name: "AWS", iconKey: "aws" },
      { name: "Vercel", iconKey: "vercel" },
      { name: "GitHub Actions", iconKey: "githubactions" },
      { name: "Linux", iconKey: "linux" },
    ],
  },
  {
    index: "05",
    category: "Workflow & AI",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "Postman", iconKey: "postman" },
      { name: "ChatGPT", iconKey: "openai" },
      { name: "Claude", iconKey: "claude" },
      { name: "Cursor", iconKey: "cursor" },
    ],
  },
  {
    index: "06",
    category: "AI & Data",
    items: [
      { name: "Python", iconKey: "python" },
      { name: "NumPy", iconKey: "numpy" },
      { name: "Pandas", iconKey: "pandas" },
      { name: "Scikit-learn", iconKey: "scikitlearn" },
      { name: "Machine Learning fundamentals" },
      { name: "LLMs" },
      { name: "RAG" },
      { name: "LangChain" },
      { name: "Prompt Engineering" },
    ],
  },
];
