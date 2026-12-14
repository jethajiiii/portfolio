import { LayoutIcon } from "lucide-react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "to-let-globe",
    companyName: "To Let Globe",
    location: "Remote",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "Frontend Developer Intern",
        employmentPeriod: {
          start: "06.2026",
          end: "08.2026",
        },
        employmentType: "Internship",
        icon: <LayoutIcon />,
        description: `- Built and refined 10+ reusable, responsive UI components using React.js, HTML5, and Tailwind CSS, enforcing consistent layouts and behavior across desktop, tablet, and mobile breakpoints.
- Implemented 15+ GSAP-powered animations and micro-interactions for page transitions and hover states, tuning timelines and easing to keep interactions smooth without hurting page responsiveness.
- Managed shared UI and application state with Redux Toolkit and integrated REST APIs into components, handling loading, error, and empty states for a dependable user experience.
- Worked in a remote team using Git/GitHub branching and pull requests, incorporating review feedback to ship clean, maintainable code.`,
        skills: [
          "React.js",
          "HTML5",
          "Tailwind CSS",
          "GSAP",
          "Redux Toolkit",
          "REST APIs",
          "Git",
          "GitHub",
        ],
        isExpanded: true,
      },
    ],
  },
]
