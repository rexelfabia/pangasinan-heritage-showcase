# Pangasinan Heritage Digital Showcase

**Project Title:** Pangasinan Heritage Digital Showcase
**Student Name:** Rexel Fabia
**Selected Framework:** Nuxt 3 (Vue 3), Static Site Generation

**Live Website:** [https://YOUR-GITHUB-USERNAME.github.io/pangasinan-heritage-showcase/](https://YOUR-GITHUB-USERNAME.github.io/pangasinan-heritage-showcase/)

A mobile-first, accessible static website that promotes the heritage sites of Pangasinan, including the Hundred Islands of Alaminos, Cape Bolinao Lighthouse and Balungao Hot Spring. It is built with Nuxt 3, organized using Brad Frost's Atomic Design methodology, and deployed to GitHub Pages as static files (JAMstack).

## Features

- 12 pre-rendered static pages: Home, Heritage Sites, 8 site detail pages, About and a live Design System page
- Keyword and category search that filters sites instantly, with screen-reader announcements
- Mobile-first, responsive layouts using CSS Grid and container queries
- WCAG 2.1 AA: color contrast, keyboard navigation, visible focus, skip link, alt text
- No web fonts and lightweight SVG illustrations, for fast loading on 3G/4G

## Atomic Design structure

| Level | Components | Folder |
| --- | --- | --- |
| Atoms | Color tokens, Typography (BaseText), Button, Icon, Image | `assets/css/tokens.css`, `components/atoms/` |
| Molecules | Heritage Card, Search Form, Navigation Item | `components/molecules/` |
| Organisms | Heritage Grid, Header Navigation, Site Footer | `components/organisms/` |
| Template | Default layout | `layouts/default.vue` |
| Pages | Home, Heritage Sites, Site detail, About, Design System | `pages/` |

Site content lives in `content/heritage-sites.json` and is read only through `composables/useHeritageSites.ts`, so content can change without touching components.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install              # install dependencies
npm run dev              # development server at http://localhost:3000
npm run generate         # static build in .output/public
npx serve .output/public # preview the static build
```

## Deployment (GitHub Pages)

Deployment is automatic. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`:

1. Installs dependencies with `npm ci`
2. Generates the static site with `nuxt build --preset github_pages`, using `NUXT_APP_BASE_URL=/<repository-name>/` so all links and images work from the repository sub-folder
3. Uploads `.output/public` and publishes it to GitHub Pages

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## Adding a heritage site

Add one entry to `content/heritage-sites.json` and its image to `public/images/`, then push. The new `/sites/<slug>` page is generated automatically.
