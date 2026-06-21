export interface ExperienceEntry {
  id: string;
  role: string;
  org: string;
  period: string;
  type: "work" | "education";
  summary: string;
  project?: {
    name: string;
    description: string;
  };
  stack?: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: "better-tomorrow",
    role: "Full Stack Web Development Intern",
    org: "Better Tomorrow",
    period: "December 2025",
    type: "work",
    summary:
      "Developed and deployed Homify, a production e-commerce web application, working across the entire stack from data modeling to AWS deployment.",
    project: {
      name: "Homify — E-Commerce Web Application",
      description:
        "Built and shipped a MERN e-commerce application on AWS with JWT authentication, REST APIs, and a MongoDB data layer.",
    },
    stack: ["AWS", "MERN", "JWT", "MongoDB"],
  },
];

export interface EducationEntry {
  id: string;
  degree: string;
  org: string;
  period: string;
}

export const education: EducationEntry[] = [
  {
    id: "sece",
    degree: "BE, Computer Science Engineering",
    org: "Sri Eshwar College of Engineering",
    period: "2024 — Present",
  },
  {
    id: "iitm",
    degree: "BS Degree in Data Science",
    org: "IIT Madras",
    period: "2025 — Present",
  },
];
