export interface Achievement {
  id: string;
  title: string;
  org: string;
  period: string;
  detail?: string;
}

export const achievements: Achievement[] = [
  {
    id: "nptel-elite",
    title: "Elite Certification — NPTEL Design Thinking: A Primer",
    org: "NPTEL",
    period: "2025",
    detail: "Scored 80%",
  },
  {
    id: "intra-college-finalist",
    title: "Finalist, Intra College Programming Championship",
    org: "Sri Eshwar College of Engineering",
    period: "2025",
  },
  {
    id: "iitm-foundation",
    title: "Completed Foundation Level",
    org: "IIT Madras BS Degree in Data Science",
    period: "2025",
  },
];
