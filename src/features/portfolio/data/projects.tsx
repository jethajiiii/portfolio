import type { Project, ProjectCategory } from "../types/projects"

/** Filter chips shown above the project list, in display order. */
export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "web", label: "Full-Stack" },
  { id: "realtime", label: "Real-Time" },
  { id: "ui", label: "UI & Maps" },
  { id: "tool", label: "Collaboration" },
]

export const PROJECTS: Project[] = [
  {
    id: "aao-chale",
    title: "AaoChale — Ride Booking Platform",
    link: "https://aao-chale.vercel.app",
    status: "Live",
    categories: ["web", "realtime", "ui"],
    skills: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Socket.io",
      "JWT",
      "RBAC",
      "React-Leaflet",
      "GSAP",
    ],
    description: `- Engineered a scalable MERN-stack ride-hailing platform featuring a 2-role RBAC system, secured by stateless JWT authentication and a MongoDB TTL-indexed token blacklist.
- Architected a real-time event pipeline using Socket.io, handling ride-scoped namespaces, 10-second live GPS coordinate broadcasting, and a cryptographic OTP verification system.
- Optimized frontend application performance by integrating React-Leaflet for sub-second live-map tracking, applying 60fps GSAP animations, and reducing network requests by ~70% via a 300ms debounce guard on geocoding APIs.`,
    image: "/images/projects/aao-chale.png",
    isExpanded: true,
  },
  {
    id: "go-along",
    title: "GoAlong — Logistics Marketplace",
    link: "https://go-along-ten.vercel.app",
    status: "Live",
    categories: ["web", "realtime"],
    skills: [
      "React 19",
      "Express 5",
      "MongoDB",
      "Socket.io",
      "Google OAuth 2.0",
      "JWT",
      "Leaflet",
      "Razorpay",
      "Docker",
      "Vercel",
      "Render",
    ],
    description: `- Built a full-stack P2P logistics marketplace (React 19 + Express 5 + MongoDB) with a 6-state shipment lifecycle, Haversine geospatial matching, and KYC-gated RBAC across 4 user roles (sender, deliverer, both, admin).
- Implemented JWT refresh token rotation + Google OAuth 2.0, real-time Socket.IO chat with read-receipts, and live Leaflet GPS tracking; engineered a 3-stage Razorpay escrow flow with HMAC-SHA256 verification and 4-digit OTP delivery confirmation.
- Designed a virtual wallet with real-time balance computation and an admin dashboard with optimistic-UI KYC approvals and dispute resolution; containerized the application with Docker and deployed on Vercel + Render.`,
    image: "/images/projects/go-along.png",
    isExpanded: true,
  },
  {
    id: "draw-us",
    title: "Draw.us — Real-Time Collaborative Whiteboard & Video Chat",
    link: "https://drawus.vercel.app",
    status: "Live",
    categories: ["web", "realtime", "tool"],
    skills: [
      "Next.js",
      "TypeScript",
      "HTML5 Canvas",
      "WebRTC",
      "WebSockets",
      "PostgreSQL",
      "Prisma ORM",
      "Turborepo",
    ],
    description: `- Built a real-time draw mode with an infinite HTML5 canvas, dynamic shape rendering, and live multi-user synchronization, supporting 20+ concurrent users with sub-150ms update latency.
- Implemented a draw + VC mode with peer-to-peer audio/video using WebRTC and a custom WebSocket signaling server, enabling low-latency collaboration.
- Developed a scalable Turborepo monorepo that decoupled the Next.js frontend, WebSocket server, and PostgreSQL/Prisma backend into independently buildable services, reducing build/deploy time by ~35%.`,
    image: "/images/projects/draw-us.png",
    isExpanded: true,
  },
]
