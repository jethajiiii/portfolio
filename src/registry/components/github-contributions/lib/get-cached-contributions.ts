import { unstable_cache } from "next/cache"

import type { Activity } from "@/registry/components/contribution-graph"

const DEFAULT_CONTRIBUTIONS_API_URL =
  "https://github-contributions-api.jogruber.de/v4"

type GitHubContributionsResponse = {
  contributions: Activity[]
}

export const getCachedContributions = unstable_cache(
  async (username: string) => {
    const apiUrl =
      process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL ||
      DEFAULT_CONTRIBUTIONS_API_URL

    try {
      const res = await fetch(`${apiUrl}/${username}?y=last`)
      if (!res.ok) {
        return []
      }
      const data = (await res.json()) as GitHubContributionsResponse
      return data.contributions ?? []
    } catch {
      return []
    }
  },
  ["github-contributions"],
  { revalidate: 86400 } // Cache for 1 day (86400 seconds)
)
