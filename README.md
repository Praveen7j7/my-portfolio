# my-portfolio

Personal portfolio of Praveen Jha, software engineer (backend and full stack).

Built with [Astro](https://astro.build) and Tailwind CSS. Static output with about 22 KB of JavaScript, light and dark themes, a command menu (Ctrl/⌘ K), and a case study page for each project.

## Run it

Needs Node 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # writes dist/
npm run preview   # serves dist/
```

## Where things live

| Change | File |
|---|---|
| Name, role, email, links, experience, education | `src/data/profile.ts` |
| Case studies (one Markdown file each) | `src/content/work/*.md` |
| Skills and where each was used | `src/data/skills.ts` |
| "More work" list | `src/data/archive.ts` |
| "What I can help with" cards | `src/components/Services.astro` |
| Résumé page (prints to a 2-page PDF, built from the files above) | `src/pages/resume.astro` |
| Photos and screenshots | `src/assets/` |
| Colours, fonts, spacing | `src/styles/global.css` |

Lines marked `CONFIRM` in `src/data/profile.ts` still need checking.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`:
**https://praveen7j7.github.io/my-portfolio/**

One-time setup: in the repository, Settings → Pages → Build and deployment → Source: **GitHub Actions**.

Internal links go through `url()` in `src/lib/url.ts`, so the site works under the `/my-portfolio` path. To serve it from a custom domain or another host (Cloudflare Pages: build `npm run build`, output `dist`), set `SITE_URL` to the domain and `BASE_PATH=/`.
