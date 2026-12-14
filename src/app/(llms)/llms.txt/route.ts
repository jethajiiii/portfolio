import { SITE_INFO } from "@/config/site"
import { AWARDS } from "@/features/portfolio/data/awards"
import { BLOG_POSTS } from "@/features/portfolio/data/blog"
import { CERTIFICATIONS } from "@/features/portfolio/data/certifications"
import { CONTRIBUTIONS } from "@/features/portfolio/data/contributions"
import { USER } from "@/features/portfolio/data/user"

const links = [
  `- [About](${SITE_INFO.url}/about.md): A quick intro to me, my tech stack, and how to connect.`,
  `- [Experience](${SITE_INFO.url}/experience.md): Highlights from my career and key roles I've taken on.`,
  `- [Education](${SITE_INFO.url}/education.md): Where I studied and what I focused on.`,
  `- [Projects](${SITE_INFO.url}/projects.md): Selected projects that show my skills and engineering work.`,
]

if (CONTRIBUTIONS.length > 0) {
  links.push(
    `- [Open Source](${SITE_INFO.url}/contributions.md): Pull requests I've contributed to open-source projects.`
  )
}

if (AWARDS.length > 0) {
  links.push(
    `- [Achievements](${SITE_INFO.url}/awards.md): My key achievements and honors.`
  )
}

if (CERTIFICATIONS.length > 0) {
  links.push(
    `- [Certifications](${SITE_INFO.url}/certifications.md): Certifications and credentials I've earned.`
  )
}

const blogSection =
  BLOG_POSTS.length > 0
    ? `\n## Blog\n\n${BLOG_POSTS.map((item) => `- [${item.title}](${item.href}): ${item.description}`).join("\n")}\n`
    : ""

const content = `# ${USER.displayName}

> ${USER.bio}

${links.join("\n")}
${blogSection}`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  })
}
