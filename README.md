# Saleh Balakishiyev: Portfolio

[![CI](https://github.com/saleh-b/saleh-b.github.io/actions/workflows/node.js.yml/badge.svg?branch=main)](https://github.com/saleh-b/saleh-b.github.io/actions/workflows/node.js.yml)

Source of [saleh-b.github.io](https://saleh-b.github.io/): a portfolio and
résumé built with Next.js, React, TypeScript and Tailwind CSS, published as
static files on GitHub Pages.

## Run it

You need Node.js 22.22 or newer (24.15 or newer on the 24 line).

```bash
npm ci
npm run dev     # http://localhost:3000
```

## Edit the content

| What                              | Where                                  |
| --------------------------------- | -------------------------------------- |
| Name, role, city, email, phone    | `src/data/profile.json`                |
| Social links                      | `src/data/contact.ts`                  |
| Homepage introduction             | `src/components/Template/Hero.tsx`     |
| About page                        | `src/data/about.ts`                    |
| Work history                      | `src/data/resume/work.ts`              |
| Skills, certifications, languages | `src/data/resume/`                     |
| Résumé summary                    | `app/resume/page.tsx`                  |
| Projects                          | `src/data/projects.ts`                 |
| Downloadable CV                   | `public/Saleh-Balakishiyev-Resume.pdf` |
| Certificate files                 | `public/certificates/`                 |
| Photo                             | `public/images/me.jpg`                 |

After changing your name, role, city or the colours, run `npm run icons` and
`npm run og`, then commit the files they write. CI fails when those images are
out of date.

## Check and deploy

```bash
npm run format
npm run lint
npm run type-check
npm test
npm run build
npm run verify-export
```

A push to `main` builds, checks and deploys the site through
[GitHub Actions](.github/workflows/node.js.yml).

Everything in this repository is public, including its history. Do not commit
files with personal details you would not publish.

## Credits and license

Based on [mldangelo/personal-site](https://github.com/mldangelo/personal-site),
used under the [MIT License](LICENSE).
