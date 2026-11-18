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
| Photos and screenshots | `src/assets/` |
| Colours, fonts, spacing | `src/styles/global.css` |

Lines marked `CONFIRM` in `src/data/profile.ts` still need checking.

## Deploy

Any static host works. On Cloudflare Pages: build command `npm run build`, output directory `dist`. Set `SITE_URL` to the final domain so canonical links and the sitemap use it.
