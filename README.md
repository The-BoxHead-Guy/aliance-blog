# Aliance Blog

The team blog of **Aliance**, the team behind [Sonderbox](https://sonderbox.cloud). Built with [EmDash](https://emdashcms.com) (v1.8.0) on Astro 7, running on Node.js with local SQLite and local file storage.

- **Primary language:** Spanish (`/`)
- **Secondary language:** English (`/en/`)
- **Admin panel:** English only, at `/_emdash/admin`

## Run locally

```bash
pnpm install
pnpm dev
```

- Site (Spanish): http://localhost:4321/
- Site (English): http://localhost:4321/en/
- Admin: http://localhost:4321/_emdash/admin/

The first visit to the admin opens the setup wizard. Enter the site title/tagline you want, keep “include sample content” checked to load the seeded pages, posts, bylines, menus and widgets, then register your own passkey.

## What is editable

| Area | Where in the admin | Notes |
| --- | --- | --- |
| Posts | Posts | Title, excerpt, body (Portable Text), featured image. Drafts, revisions, preview, scheduling, SEO and comments are enabled. |
| Homepage | Pages → **Home** (`home`) | `Title`, `Eyebrow`, `Intro`, `Hero Image`, `Button Label`, `Button URL` drive the hero on `/`; the latest posts below are queried live. Duplicate as a translation to edit the English home. |
| Static pages | Pages | About (`/pages/nosotros`, English `/en/pages/about`) plus any new pages. The extra hero fields are optional and only used by Home. |
| Authors | Bylines | Jhon Alessandro (masteraless.com) and Carlos Uzcátegui (carlosuzt.com), with bios and links. |
| Categories & tags | Categories / Tags | Localized terms (`Ingeniería`/`Engineering`, `Agentes de IA`/`AI Agents`, …) power archives at `/category/…`, `/tag/…` and their `/en/…` counterparts. |
| Navigation | Menus → Primary | One menu per locale. Seed links: Inicio/Artículos/Nosotros and Home/Posts/About. |
| Sidebar & footer | Widget Areas | Sidebar: search, categories, tags, recent posts, archive. Footer: an editable “Sobre Aliance” content widget. |
| Site identity | Settings → General | Site title, tagline, logo, timezone. |
| Comments | Comments | Enabled on posts; the seeded content has none yet. Moderation should be configured before a public launch. |
| Media | Media | Local uploads in `uploads/` (gitignored). |

## How the bilingual setup works

- `astro.config.mjs` configures `i18n` with `defaultLocale: "es"` and `locales: ["es", "en"]`. Spanish is unprefixed; English routes mirror the Spanish ones under `src/pages/en/`.
- Content translations are separate entries linked in EmDash. In the editor, open a Spanish entry and use the **Translations** panel to create or edit its English version. English-only posts/pages are also possible; they simply have no Spanish sibling.
- A valid `/en/` URL only renders when a published English entry exists at that slug; otherwise it serves the English 404.
- Theme strings (navigation, archive labels, search, 404, reading time, dates) live in `src/i18n/ui.ts`.
- The public tagline falls back to an English counterpart on `/en/` pages when Settings still holds the seeded Spanish tagline; a custom tagline is used as written on both.

## Seeded content

- 2 posts in Spanish, each with an English translation: *Por qué escribimos en Aliance* / *Why we write at Aliance* and *Habilidades que los agentes pueden leer* / *Skills agents can read*.
- Home and About pages in both languages.
- Bylines, categories, tags, Primary menu (es/en), sidebar and footer widget areas, and the two reusable sections (`newsletter-signup`, `about-author`).
- Seed file: `seed/seed.json` (validated with `npx emdash seed seed/seed.json --validate`). Local database and uploads are gitignored.

## Theme

- Tokens are overridden in `src/styles/theme.css`: warm paper palette, oxide-orange accent, Newsreader headings + Inter text + JetBrains Mono labels. Light/dark mode both supported.
- Fonts are loaded in `astro.config.mjs` (`Inter`, `Newsreader`, `JetBrains Mono`).

## Deploying later (not done yet)

The site is currently local-only: SQLite (`data.db`), local uploads and a dev-generated `EMDASH_ENCRYPTION_KEY` in `.env`. Before deploying, choose a host, provision the database/storage, set `site`, and move `.env` secrets into the host's secret store. Nothing has been deployed or connected to an external account.
