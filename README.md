# Architecture studio website

Website for an architecture and interior design studio: French (default), Arabic (RTL) and English.
React, Vite, TypeScript, Tailwind CSS, React Router, Motion, react-i18next, React Hook Form, Zod. No backend.

```bash
npm install          # Node.js 22.22 or newer
npm run dev          # http://localhost:5173
npm run build        # type check + production build in dist/
npm run preview      # serve the build
npm run photos       # re-optimise everything in photos-src/
```

## Change the name and contact details

Edit `src/data/site.ts`. The studio name is written only there, once per language (`name.fr`,
`name.en`, `name.ar`). The navbar, footer, page titles, share tags and WhatsApp message all use it.
The rest of the file holds the site URL, email, phone, WhatsApp number and map search.

After renaming, reread the French and Arabic sentences that include the name (`${name}` in
`src/i18n/locales/`), since "de" and "ل" may need adjusting, and check that the name still fits
in the navbar on a narrow phone.

- `whatsapp`: digits only, international format. **While it is empty, the WhatsApp buttons
  do not reach you**: WhatsApp asks the visitor to pick a contact.
- `url`: set your real domain (used for canonical links, share previews and the sitemap).

## Change the texts

| What | File |
|---|---|
| Menus, headings, page texts, form labels | `src/i18n/locales/fr.ts`, `ar.ts`, `en.ts` |
| Projects | `src/data/projects.ts` |
| Services and the 4 process steps | `src/data/services.ts` |
| Studio approach | `src/data/studio.ts` |
| Photo alt texts | `src/data/photos.ts` |

French is the reference: TypeScript reports keys missing from Arabic or English.

## Change the photos

1. Put your file in `photos-src/`, e.g. `photos-src/villa-salon.jpg` (at least 1920 px wide if possible).
   To replace a photo, reuse its file name.
2. Run `npm run photos`. It applies the warm grade, creates WebP sizes and updates `src/data/photos.json`.
3. For a new name, add its alt text in `src/data/photos.ts` (the build fails until you do),
   then use the name in a project's `cover` or `gallery`.
4. Remove the old photo's entry from `src/data/credits.json` and run `npm run photos` again.
   When the entries are all gone, you can delete the Credits page, its route and footer link.

The grade is the `grade` function in `scripts/optimize-photos.mjs`.
The home hero uses `hero`, which also produces the share image.

## Add a project

Add an object to `projects` in `src/data/projects.ts`; TypeScript lists the required fields.
The "Concept" labels and disclaimer are applied to every project. Before adding **built** work,
make them conditional in `ProjectCard.tsx` and `ProjectDetail.tsx`.
The home page's four projects are chosen by slug in `src/pages/Home.tsx`.

## Before going live

- [ ] Real phone, WhatsApp, email and domain
- [ ] Your own photos, or keep the Credits page (the CC licences require attribution)
- [ ] Native-speaker proofreading of French and Arabic
- [ ] Legal notice and privacy information (in Morocco, see Law 09-08 and the CNDP)

## Deploy

Push to a Git repository, then import it in **Vercel** or **Netlify**. `vercel.json` and
`netlify.toml` hold the settings. If the project is in a subfolder, set it as the root/base directory.

## Limits

- The form opens WhatsApp or the visitor's email app with the message filled in; the visitor presses send.
- Link previews in WhatsApp or Facebook show the home page's title and image for every page,
  because this is a single-page app. Per-project previews would need pre-rendering.

## Photos

Illustrative images from Wikimedia Commons and Openverse, not work by the studio. See `CREDITS.md`.
