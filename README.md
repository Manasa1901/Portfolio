# Manasa Devi Chapagain — Portfolio

A premium, recruiter-focused developer portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and a hand-written shadcn/ui-style component layer.

## Stack

- **Next.js 15** (App Router, React 18)
- **TypeScript**
- **Tailwind CSS v4** (CSS-variable design tokens, no `tailwind.config.js` needed)
- **Framer Motion** for animation
- **Radix UI primitives** + `class-variance-authority`, styled in the shadcn pattern (`src/components/ui`)
- **Lucide Icons**
- Self-hosted fonts via `@fontsource` (Space Grotesk, Inter, JetBrains Mono) — no Google Fonts dependency at build time
- `react-hook-form` + `zod` for the contact form, `sonner` for toasts, `cmdk` for the command palette

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Editing content

All copy lives in `src/data/*.ts` — there's no content hardcoded in components. Edit these to update the site:

- `site.ts` — name, role, contact info, social links, SEO metadata
- `nav.ts` — navbar / mobile menu links
- `skills.ts` — skill categories and chips
- `experience.ts` — work experience + education timeline
- `projects.ts` — project cards (title, description, tech, links, category)
- `coding-profiles.ts` — LeetCode / SkillRack / CodeChef / HackerRank stats
- `achievements.ts` — achievement timeline cards
- `certifications.ts` — certification grid

## Replacing placeholders

- **Resume**: replace `public/resume-manasa-devi-chapagain.pdf` with the real PDF (same filename, or update `resumeUrl` in `src/data/site.ts`).
- **Social links**: update `github`, `linkedin`, `leetcode`, `codechef` in `src/data/site.ts`.
- **Project links**: each entry in `src/data/projects.ts` has `github` and `demo` URLs — point them at the real repos/deployments.
- **Profile avatar**: the hero currently shows an initials avatar (`MC`). To swap in a real photo, replace the initials block in `src/components/sections/hero.tsx` with a Next.js `<Image />` pointed at a file in `public/`.
- **OG image**: `src/app/opengraph-image.tsx` generates the social-share image dynamically at request time — edit the JSX there to change it instead of swapping a static file.

## Contact form

The form validates client-side (Zod) and currently submits via a `mailto:` link so it works with zero backend setup. To wire it to a real email service (Resend, SendGrid, Formspree, etc.), replace the `onSubmit` handler in `src/components/sections/contact.tsx` with a `fetch` call to an API route or third-party endpoint.

## Design system

Design tokens (colors, spacing radius, animation keyframes) are defined once in `src/app/globals.css` under `:root` / `@theme inline`, with a `.light` class override for the theme toggle. The dark theme is the primary identity per the brief; light mode reuses the same accent system on lighter surfaces.

The visual signature is a terminal/IDE motif (`src/components/shared/terminal-window.tsx`), reused across the hero and the coding-profiles section, paired with `>`-prefixed section labels instead of numbered markers.

## Deploying

This is a standard Next.js app — deploys cleanly to Vercel (`vercel deploy`), or any Node host that can run `next build && next start`.
