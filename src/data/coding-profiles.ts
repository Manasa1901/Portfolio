export interface CodingStat {
  label: string;
  value: number;
  suffix?: string;
}

export interface CodingProfile {
  id: string;
  platform: string;
  command: string;
  handle: string;
  url: string;
  stats: CodingStat[];
  accent: "indigo" | "violet" | "mint" | "amber";
}

export const codingProfiles: CodingProfile[] = [
  {
    id: "leetcode",
    platform: "LeetCode",
    command: "leetcode --stats",
    handle: "@Manasa_devi",
    url: "https://leetcode.com/u/Manasa_devi/",
    accent: "amber",
    stats: [
      { label: "Problems Solved", value: 160, suffix: "+" },
      { label: "Contest Rating", value: 1403 },
      { label: "Max Streak", value: 32, suffix: " days" },
    ],
  },
  {
    id: "skillrack",
    platform: "SkillRack",
    command: "skillrack --stats",
    handle: "@manasadevi",
    url: "https://www.skillrack.com/faces/resume.xhtml?id=514979&key=0e5ad26e1bfd70f03a64f6fb53f069fc0a4246b1",
    accent: "indigo",
    stats: [
      { label: "Problems Solved", value: 1160, suffix: "+" },
      { label: "Bronze Medals", value: 286 },
      { label: "Certificates", value: 7 },
    ],
  },
  {
    id: "codechef",
    platform: "CodeChef",
    command: "codechef --stats",
    handle: "@manasadevi_19",
    url: "https://www.codechef.com/users/manasadevi_19",
    accent: "violet",
    stats: [
      { label: "Problems Solved", value: 310, suffix: "+" },
      { label: "Contest Rating", value: 813 },
    ],
  },
  {
    id: "hackerrank",
    platform: "HackerRank",
    command: "hackerrank --stats",
    handle: "@manasadevi_19",
    url: "https://www.hackerrank.com/profile/manasadevi_19",
    accent: "mint",
    stats: [
      { label: "Badges Earned", value: 6 },
      { label: "SQL Rating", value: 3, suffix: "-Star Silver" },
    ],
  },
];
