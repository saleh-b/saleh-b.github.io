# AGENTS.md

Rules for AI coding agents working on this site. `CLAUDE.md` imports this file.

## Rules

- **Never invent a personal fact.** Names, dates, roles, metrics and links come
  from the owner or a primary source. Ask when one is missing.
- **The repository is public, history included.** Never commit the German
  Lebenslauf, a birth date, a street address, or an unredacted telc
  certificate.
- **Work on a topic branch.** A push to `main` deploys, so pushing or merging
  there needs the owner's go-ahead.
- **Change inputs, not generated files.** `npm run icons` and `npm run og`
  rebuild the icon set and the share card.
- **Keep role and bio copy in step** across `src/data/profile.json`,
  `SITE_DESCRIPTION` in `src/lib/utils.ts`, the hero, `src/data/about.ts`,
  `src/data/resume/work.ts` and the summary in `app/resume/page.tsx`.

## Traps

- The site is a static export (`output: 'export'`): no server features.
- `homepage` in `package.json` is the one public URL setting. Pass raw `src`
  and `href` paths through `withBasePath`.
- Styles are plain CSS in `app/styles/`, with colours from the tokens. Tailwind
  supplies only the reset and the tokens; utility classes are not generated.
- A route in `src/data/routes.ts` needs an entry in `app/llms.txt/route.ts`.
- The contact page's email layout is measured against the address length, in
  `app/styles/pages/contact.css`.
- `npm run measure-export` compares `out/` with `scripts/budget.json`. Raise a
  limit only on purpose.
- On Windows a few tests that create symlinks or read fixture paths fail; CI
  runs them on Linux.

## Definition of done

```bash
npm run format:check
npm run lint
npm run type-check
npm run test:coverage
npm run og:check
npm run build
npm run verify-export
npm run measure-export
npm run check-reflow   # needs Chrome; set CHROME_PATH if it is not found
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
