# Roon Architects — website

Mixed English / Afrikaans static site for Roon Argitekte, Paternoster.
Built with Astro + Tailwind v4 + Lenis. Every page is real HTML, so it is fast and fully indexable.

## Run it

```powershell
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the finished site to dist/
npm run preview    # serve dist/ locally
```

## Publish

Hosted on **Cloudflare Pages**, connected to this GitHub repository: every push to `main` (including every save on
the editing page) builds and publishes the site at https://www.roonargitektearchitects.com.

Cloudflare Pages project settings: framework preset **Astro**, build command `npm run build`, output directory `dist`.
If it is set up as a Cloudflare Worker instead, `wrangler.jsonc` serves `dist/` as static files (deploy command `npx wrangler deploy`).
No environment variables are needed (the Node version comes from `.node-version`). `public/_headers` keeps the
`*.pages.dev` / `*.workers.dev` test addresses out of Google and sets long caching for built files.

After launch: add the site to Google Search Console and submit `https://www.roonargitektearchitects.com/sitemap.xml`.
A Google Business Profile for the Paternoster address helps local search most of all.

## Editing (for Alvin)

Alvin edits the projects himself on the editing page at https://app.pagescms.org (set up in `.pages.yml`,
labels in Afrikaans). He is invited by email (alvin.roon@gmail.com) under **Collaborators** in Pages CMS and
signs in with an emailed link, so he needs no GitHub account. Invitations expire after 24 hours; send a new one
from the same page if needed. The Pages CMS GitHub App must have access to this repository. Every save commits
to `main`, and the site republishes itself a few minutes later.

- **Projects** (name, place, year, firm, description, extra paragraphs, awards, photos, featured on the home page):
  `content/projects.json`, one list, shown on each category page in that order.
- **Photos** he uploads land in `src/assets/img/`; the site makes the web sizes when it builds.
- Each project is written in one language (Afrikaans or English), and its small print follows that language.

## Where things live

| What | File |
| --- | --- |
| Phone numbers, address, Facebook, WhatsApp | `src/data/site.ts` |
| Projects (text and photos) | `content/projects.json` (editing page), read by `src/data/projects.ts` |
| Construction journal groups | `src/data/journal.ts` |
| Page titles & meta descriptions | `src/i18n/ui.ts` |
| URLs for both languages | `src/i18n/routes.ts` |
| Other photos + alt text (EN/AF) | `scripts/images.json` → run `npm run images` |
| Colours & fonts | `src/styles/global.css` (`@theme`) |
| Home scroll choreography | `src/scripts/stage.ts` |

To add a photo: put the original in `media/`, add it to `scripts/photo-index.tsv` and `scripts/images.json`, run `npm run images`, then reference its key in a journal entry or page. For a project, just use the editing page, or add the photo to the project's list in `content/projects.json`.

## SEO included

Per-page titles and descriptions in both languages · canonical URLs · `hreflang` en/af/x-default · Open Graph and Twitter cards with a 1200×630 image per page ·
JSON-LD (`ProfessionalService`/`LocalBusiness`, `Person`, `WebSite`, `BreadcrumbList`, project `ItemList`s, `FAQPage`, `ImageGallery`) ·
sitemap with language alternates · robots.txt · geo meta for Paternoster · responsive WebP images with alt text · one `<h1>` per page · semantic HTML.
