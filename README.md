# Mukul Bhardwaj — Portfolio

Personal portfolio of **Mukul Bhardwaj** — Full-Stack Developer.

## Editing content

All content lives in `src/features/portfolio/data/`:

| File                | Section                                                       |
| ------------------- | ------------------------------------------------------------- |
| `user.ts`           | Name, bio, contact, about, resume, avatar                     |
| `social-links.ts`   | Social profiles (icons in `components/social-link-icons.tsx`) |
| `experiences.tsx`   | Work & internship experience                                  |
| `education.ts`      | Education                                                     |
| `projects.tsx`      | Projects                                                      |
| `tech-stack.tsx`    | Stack badges (icons from `@icons-pack/react-simple-icons`)    |
| `awards.tsx`        | Achievements                                                  |
| `blog.ts`           | External blog posts (optional)                                |
| `certifications.ts` | Certifications (optional)                                     |
| `contributions.ts`  | Open source PRs (optional)                                    |

Avatar: `public/images/avatar.png`. Resume: `public/resume.jpg`. Favicon: `public/icon.svg` / `public/icon-dark.svg`.

## Development

```bash
pnpm i
pnpm dev
```

Before pushing:

```bash
pnpm lint
pnpm check-types
pnpm format:check
pnpm build
```
