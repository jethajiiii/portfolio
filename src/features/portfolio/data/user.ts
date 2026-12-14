import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Mukul",
  lastName: "Bhardwaj",
  displayName: "Mukul Bhardwaj",
  username: "jethajiiii",
  gender: "male",
  pronouns: "he/him",
  bio: "Full-stack developer building reliable, real-time web applications and scalable backend systems.",
  flipSentences: [
    "Full-Stack Developer.",
    "Building real-time web applications.",
    "Node.js, TypeScript, Next.js & PostgreSQL.",
    "300+ DSA problems solved.",
  ],
  address: "Delhi NCR, India",
  emailB64: "bXVrdWxiaGFyZHdhajEwMkBnbWFpbC5jb20=", // base64 encoded
  phone: "8272884566",
  website: "https://github.com/jethajiiii",
  jobTitle: "Full-Stack Developer",
  jobs: [
    {
      title: "Frontend Developer Intern",
      company: "To Let Globe",
      experienceId: "to-let-globe",
    },
  ],
  about: `- I’m **Mukul Bhardwaj** — a full-stack developer who enjoys building reliable, real-time web applications and solving complex engineering problems.
- Hands-on experience across frontend, backend, and foundational DevOps, with a focus on scalable and user-focused systems using **TypeScript, Node.js, React.js, Next.js, Express.js, PostgreSQL, MongoDB, Redis, and Docker**.
- **Frontend Developer Intern** at **To Let Globe** (June 2026 – August 2026), building 10+ responsive UI components, 15+ GSAP animations, and Redux Toolkit + REST API integrations.
- Built real-time full-stack projects including [AaoChale](https://aao-chale.vercel.app) (ride-hailing platform), [GoAlong](https://go-along-ten.vercel.app) (P2P logistics marketplace), and [Draw.us](https://drawus.vercel.app) (collaborative whiteboard & WebRTC video chat).
- Strong foundation in data structures and algorithms with **300+ problems solved** on LeetCode and GeeksforGeeks across 10+ contests, with a growing focus on system design and backend engineering.
`,
  avatar: "/images/avatar.png",
  ogImage:
    "/og/simple?title=Mukul%20Bhardwaj&description=Full-Stack%20Developer%20%C2%B7%20Real-Time%20%26%20Scalable%20Systems",
  resumeUrl: "/resume",
  timeZone: "Asia/Kolkata",
  keywords: [
    "mukul bhardwaj",
    "jethajiiii",
    "full stack developer",
    "backend developer",
    "frontend developer",
    "react developer",
    "nextjs developer",
    "nodejs developer",
    "typescript developer",
    "delhi ncr",
  ],
  dateCreated: "2026-12-14", // YYYY-MM-DD
}
