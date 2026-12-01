# portfolio

Personal portfolio — home page plus a small blog. Terminal-style theme (Geist Mono, one green accent), dark by default with a light toggle. Next.js (App Router) + TypeScript + Tailwind CSS 4. Deployed on Vercel.

## Structure

- `src/app/` — routes (App Router). `layout.tsx` holds metadata/JSON-LD/fonts, the theme-init script and the shared top bar. `page.tsx` is the home page, `blog/` the blog index and `blog/[slug]` post pages, `feed.xml/route.ts` the RSS feed, `llms.txt/route.ts` the plain-text profile for AI assistants, `sitemap.ts`/`robots.ts` Next's file-convention SEO routes (robots explicitly allows search and AI crawlers).
- `src/components/` — presentational components, one per file, no barrel exports. Server components except `ThemeToggle.tsx` (the only `"use client"`, it needs a click handler); don't add another unless a component actually needs interactivity/hooks.
- `src/content/profile.ts` — single source for profile facts (name, role, company, location, links, stack) plus `seoTitle`/`seoDescription`; used by metadata, JSON-LD, `llms.txt` and the page. `src/content/projects.ts` — the open-source project list.
- `src/content/posts.ts` — the blog post registry. A post is an entry there plus a JSX `Body` component; with no entries the blog shows an empty state and the home page hides "Recent writing". Never add placeholder/sample posts.
- `public/` — static assets (resume, avatar).

Keep it minimal: the top bar holds only "Hey 👋", Blog and the theme toggle. New home sections go directly in `src/app/page.tsx`. No animations or transitions; hover changes colour only. Contact icons (`SocialLinks`) appear once per page: on the home profile card, and in the footer (`<Footer withSocial />`) only on pages without that card.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` / `npm run start` — production build/serve
- `npm run lint` / `npm run lint:fix` — ESLint (flat config, `eslint.config.mjs`)
- `npm run format` / `npm run format:check` — Prettier (Tailwind class sorting via `prettier-plugin-tailwindcss`)
- `npm run typecheck` — `tsc --noEmit`

Run lint + typecheck + format:check before considering a change done.

## Conventions

- ESLint pinned to `^9` — `eslint-config-next@16`'s bundled `eslint-plugin-react` is not yet ESLint 10-compatible (breaks on `context.getFilename`). Don't bump to ESLint 10 until that's fixed upstream.
- `eslint.config.mjs` imports `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` directly — do not reintroduce `FlatCompat`/`compat.extends("next/...")`, it crashes (eslint-config-next 16 ships flat config natively, not legacy eslintrc shareable configs).
- Colors/fonts are CSS variables in `src/app/globals.css` (`:root` = dark, `[data-theme="light"]` = light), mapped into Tailwind utilities by the `@theme inline` block in the same file. There is no `tailwind.config.js` (Tailwind 4 ignores it without `@config`). Only define tokens actually used by a component — check usage with `grep` before adding one, and delete it from `:root`, the light block and `@theme inline` if you remove its last use. Use the `light:` variant for light-only overrides.
- No component library, no client state management — keep it that way unless the site's scope actually grows.
- Facts come from `src/content/profile.ts`; the prose in `page.tsx` is hand-written, so keep it consistent with that file. Copy rules: plain, human-sounding sentences, short paragraphs, only facts already on the site (never invent experience, numbers or claims), emojis rarely. Structured data: `WebSite` in `layout.tsx`, `ProfilePage` + `Person` on the home page, `BlogPosting` on posts. Google Search Console verification (`metadata.verification`) isn't set up yet; add it for real once the site is registered, don't ship a placeholder string.
- All dependencies are kept at latest except `eslint` (see above). Run `npm outdated` before assuming something needs a bump.
