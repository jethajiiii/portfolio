import type { Route } from "next"

import type { NavItem } from "@/types/nav"
import { BLOG_POSTS } from "@/features/portfolio/data/blog"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

export const LICENSE = {
  name: "MIT License",
  url: "https://opensource.org/licenses/MIT",
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

export const MAIN_NAV: NavItem<Route>[] = [
  {
    title: "Experience",
    href: "/#experience",
  },
  {
    title: "Projects",
    href: "/#projects",
  },
  {
    title: "Education",
    href: "/#education",
  },
  ...(BLOG_POSTS.length > 0
    ? [
        {
          title: "Blog",
          href: "/#blog" as Route,
        },
      ]
    : []),
]

export const MOBILE_NAV: NavItem<Route>[] = [
  {
    title: "Home",
    href: "/",
  },
  ...MAIN_NAV,
]

export const X_HANDLE: string | undefined = undefined
export const GITHUB_USERNAME = SOCIAL.github.handle
export const SOURCE_CODE_GITHUB_REPO = "jethajiiii"
export const SOURCE_CODE_GITHUB_URL = "https://github.com/jethajiiii"

export const UTM_PARAMS = {
  utm_source: "mukul-bhardwaj-portfolio",
}
