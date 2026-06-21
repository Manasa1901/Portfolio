export interface Certification {
  id: string;
  title: string;
  issuer: string;
}

export const certifications: Certification[] = [
  { id: "react-scaler", title: "React JS Course", issuer: "Scaler" },
  { id: "java-scaler", title: "Java Course — Mastering the Fundamentals", issuer: "Scaler" },
  { id: "genai-ibm", title: "Introduction to Generative AI", issuer: "IBM SkillBuild" },
  { id: "git-microsoft", title: "Introduction to Git and GitHub", issuer: "Microsoft Learn" },
  { id: "dsa-udemy", title: "Mastering Data Structures using C/C++", issuer: "Udemy" },
  { id: "cpp-sololearn", title: "Introduction to C and C++", issuer: "SoloLearn" },
];
