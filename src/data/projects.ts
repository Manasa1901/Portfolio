export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  category: "Full Stack" | "Machine Learning" | "Web App";
  featured: boolean;
  github: string;
  demo: string;
  accent: "indigo" | "violet" | "mint";
}

export const projects: Project[] = [
  {
    id: "alumnitrack",
    title: "AlumniTrack",
    description:
      "A full-stack platform that connects students with alumni, enabling mentorship matching, job recommendations, and placement-readiness tracking in one place.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    category: "Full Stack",
    featured: true,
    github: "https://github.com/Manasa1901/AlumniTrack",
    demo: "https://alumnitrack.vercel.app",
    accent: "indigo",
  },
  {
    id: "flood-monitoring",
    title: "AI-Powered Flood Monitoring and Alert System",
    description:
      "A smart-city flood monitoring system that uses machine learning and real-time data analytics with interactive dashboards to predict flood risk and generate early alerts.",
    tech: ["Machine Learning", "Python", "Dashboard Analytics"],
    category: "Machine Learning",
    featured: true,
    github: "https://github.com/Manasa1901/AI-Powered-Flood-Monitoring-and-Alert-System",
    demo: "https://flood-monitoring-demo.vercel.app",
    accent: "violet",
  },
  {
    id: "studysprint",
    title: "StudySprint",
    description:
      "A full-stack study planner with topic tracking, progress analytics, and exam scheduling, built to help students plan revision without losing momentum.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    category: "Web App",
    featured: true,
    github: "https://github.com/Manasa1901/StudySprint",
    demo: "https://study-sprint-wine.vercel.app/",
    accent: "mint",
  },
];

export const projectCategories = ["All", "Full Stack", "Machine Learning", "Web App"] as const;
