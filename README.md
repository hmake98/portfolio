# Harsh Makwana — Portfolio

Personal portfolio with a small blog. Terminal-style theme (monospace, one green accent), dark by default with a light toggle. Home page: name and intro, photo card with contact links, about, outside of work, open-source projects, and recent writing.

## Tech stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript, React 19
- **Styling**: Tailwind CSS 4 (CSS-variable color tokens + `@theme inline` in `src/app/globals.css`)
- **Fonts**: Geist Mono
- **Icons**: react-icons (Feather + Font Awesome brand icons)
- **Analytics**: Vercel Analytics + Speed Insights

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                 | Purpose                |
| ---------------------- | ---------------------- |
| `npm run dev`          | Dev server             |
| `npm run build`        | Production build       |
| `npm run start`        | Serve production build |
| `npm run lint`         | ESLint                 |
| `npm run lint:fix`     | ESLint with auto-fix   |
| `npm run format`       | Prettier write         |
| `npm run format:check` | Prettier check (CI)    |
| `npm run typecheck`    | `tsc --noEmit`         |

## Structure

```
src/
  app/
    layout.tsx          # metadata, JSON-LD, fonts, theme init, top bar
    page.tsx            # home page
    blog/page.tsx       # blog index
    blog/[slug]/page.tsx  # blog post
    feed.xml/route.ts   # RSS feed
    llms.txt/route.ts   # plain-text profile for AI assistants
    robots.ts / sitemap.ts
    globals.css         # color tokens (dark + light) + base styles
  components/
    SiteHeader.tsx      # "Hey 👋", Blog link, theme toggle
    ThemeToggle.tsx     # light/dark switch (client component)
    SocialLinks.tsx     # contact icon row
    SectionHeading.tsx  # "## Heading" section titles
    OssShowcase.tsx     # open-source repositories box
    PostList.tsx        # post list (home + blog index)
    Footer.tsx          # copyright (+ contact icons where the page has no profile card)
  content/
    profile.ts          # profile facts + SEO title/description (single source)
    projects.ts         # open-source projects
    posts.ts            # blog post registry
public/
  avatar.jpg
  resume.pdf
```

## Writing a blog post

1. Create the post body as a component, e.g. `src/content/posts/my-post.tsx` exporting `function MyPost() { return (<>…</>) }` with plain `p`, `h2`, `ul`, `pre`, `a` elements (styled by `.post-body`).
2. Add an entry to `posts` in `src/content/posts.ts`: `slug`, `title`, `date` (ISO), `summary`, `readingMinutes`, `Body`.

The post then appears on the blog index, in "Recent writing" on the home page, in `sitemap.xml` and in `feed.xml`.

See [CLAUDE.md](CLAUDE.md) for conventions and known tooling constraints.

## License

MIT
