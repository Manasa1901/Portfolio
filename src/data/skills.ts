export type SkillCategory = "Frontend" | "Backend" | "Database" | "Cloud" | "Tools" | "AI/ML";

export const skillCategories = ["All", "Frontend", "Backend", "Database", "Cloud", "Tools", "AI/ML"] as const;

export interface Skill {
  name: string;
  icon: string;
  categories: SkillCategory[];
}

export const skills: Skill[] = [
  { name: "JavaScript", icon: "Zap", categories: ["Frontend"] },
  { name: "TypeScript", icon: "FileCode2", categories: ["Frontend"] },
  { name: "React", icon: "Layers", categories: ["Frontend"] },
  { name: "Next.js", icon: "Server", categories: ["Frontend"] },
  { name: "Tailwind CSS", icon: "Wind", categories: ["Frontend"] },
  { name: "Node.js", icon: "Terminal", categories: ["Backend"] },
  { name: "Express.js", icon: "Cloud", categories: ["Backend"] },
  { name: "Python", icon: "Code2", categories: ["Backend", "AI/ML"] },
  { name: "MongoDB", icon: "Database", categories: ["Database"] },
  { name: "PostgreSQL", icon: "Database", categories: ["Database"] },
  { name: "MySQL", icon: "Database", categories: ["Database"] },
  { name: "AWS", icon: "Cloud", categories: ["Cloud"] },
  { name: "Docker", icon: "Package", categories: ["Cloud"] },
  { name: "GitHub", icon: "Github", categories: ["Tools"] },
  { name: "VS Code", icon: "Code2", categories: ["Tools"] },
  { name: "Postman", icon: "Package", categories: ["Tools"] },
  { name: "Canva", icon: "Palette", categories: ["Tools"] },
  { name: "Prisma", icon: "Package", categories: ["Backend"] },
];
