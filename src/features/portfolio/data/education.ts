import type { Education } from "@/features/portfolio/types/education"

export const EDUCATION: Education[] = [
  {
    id: "kiet",
    school: "KIET Group of Institutions",
    degree: "Bachelor of Technology",
    fieldOfStudy: "Electronics and Communication",
    period: {
      label: "Expected June 2027",
    },
    description: `- Pursuing B.Tech in Electronics and Communication with a focus on full-stack development, data structures & algorithms, system design, and backend engineering.
- Solved 300+ DSA problems on LeetCode and GeeksforGeeks across 10+ contests.`,
    skills: [
      "Data Structures & Algorithms",
      "Java",
      "TypeScript",
      "System Design",
      "Backend Engineering",
      "Full-Stack Development",
    ],
    isExpanded: true,
  },
  {
    id: "intermediate",
    school: "Colonel's Brightland Public School, Agra",
    degree: "Intermediate",
    fieldOfStudy: "80%",
    period: {
      label: "May 2022",
    },
  },
  {
    id: "high-school",
    school: "Colonel's Brightland Public School, Agra",
    degree: "High School",
    fieldOfStudy: "82.6%",
    period: {
      label: "May 2020",
    },
  },
]
