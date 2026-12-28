# Aliance Blog

The team blog of **Aliance**, the team behind [Sonderbox](https://sonderbox.cloud). Built with [EmDash](https://emdashcms.com) (v1.8.0) on Astro 7 for **Cloudflare Workers** with D1 (database) and R2 (media).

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

Local development runs the Cloudflare adapter with local D1/R2 simulations stored in `.cloudflare/state` (gitignored). Delete `.cloudflare/state` to start from a clean local database. The old `data.db` from the previous Node/SQLite setup is no longer read by the app and can be removed.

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

## Deploying to Cloudflare

Project configuration: `cloudflare.config.ts` (Worker `aliance-blog`, D1 `aliance-blog`, R2 `aliance-blog-media`, `EMDASH_ROOMS` Durable Object, five-minute-safe every-minute Cron Trigger for scheduled posts), `src/worker.ts` (EmDash Worker entrypoint), and `astro.config.mjs` (Cloudflare adapter + D1/R2 bindings). `pnpm build` and local dev already work; **nothing has been deployed yet**.

1. **Log in to Cloudflare** (interactive, uses your browser):

   ```bash
   pnpm exec cf auth login
   ```

2. **Deploy** (first deploy creates the D1 database and R2 bucket named in `cloudflare.config.ts`):

   ```bash
   pnpm deploy   # astro build && cf deploy --prebuilt
   ```

3. **Set the encryption key as a Worker secret** (use the value in `.env`; never commit it):

   ```bash
   pnpm exec cf workers secrets update EMDASH_ENCRYPTION_KEY
   ```

4. **Open the production URL** from the deploy output (`https://aliance-blog.<your-subdomain>.workers.dev`), complete the setup wizard and register the passkey there.

Important Cloudflare/EmDash details:

- **Passkeys are bound to the origin where setup runs.** If the blog will live on a custom domain (e.g. `blog.<domain>`), add the domain under `worker.domains` in `cloudflare.config.ts`, redeploy, and finish setup on that domain — or set `EMDASH_SITE_URL` before setup. A passkey created on `workers.dev` will not sign in on a later custom domain.
- **Production has its own empty D1/R2**, separate from local `.cloudflare/state`. Seeded content is applied by the setup wizard; anything written only locally is not uploaded by a deploy.
- **Comments/admin:** the passkey belongs to the first admin; add editors later from the admin. Configure comment moderation before opening comments publicly.
- **After deploy, verify:** public `/` and `/en/`, sign in to `/_emdash/admin`, upload a media file, and check scheduled publishing (`pnpm exec cf observability tail --worker aliance-blog`).
- **Schema changes after launch:** back up first; see EmDash's "Evolving a deployed site" guide. Site import/export requires the Workers Paid plan.
- Workers **Free** plan is enough to start; sandboxed plugins and site import/export need Paid.
