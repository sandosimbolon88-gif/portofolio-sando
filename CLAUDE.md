# CLAUDE.md

Personal bilingual portfolio site for Sando Alexander Simbolon. Astro (static output), deployed on Vercel from GitHub. The owner is not a developer and updates the site through Claude Code, so keep changes simple and explain them in Indonesian.

## Structure

- `src/data/profile.ts`: name, title, about, contact, impact stats, skills, certifications
- `src/data/experience.ts`: work experience and education
- `src/data/programs.ts`: programs/projects (cards on the home page and pages under `/program/<slug>/`)
- `src/i18n/ui.ts`: UI strings, the `L = { id, en }` type, and `href()` for localized URLs
- `src/content/blog/{id,en}/*.md`: blog posts (schema in `src/content.config.ts`, format example in `src/content/blog/_contoh-artikel.md`)
- `src/assets/photos/<program-slug>/`: program photos, auto-loaded and sorted by filename; the first one is the cover
- `src/assets/profile.{jpg,png,webp}`: profile photo (falls back to the "SS" monogram)
- `src/views/`: page bodies shared by both languages; `src/pages/` holds thin route files (Indonesian at `/`, English under `/en/`)

## Rules

- Every user-facing text needs both `id` and `en`. Write natural Indonesian, not a literal translation.
- Do not publish the phone number or budget amounts (IDR figures). Contact is email + LinkedIn only.
- Do not invent facts about programs, partners, numbers, or dates. Ask the owner when unsure.
- Before adding photos, resize them to at most 2000px on the long edge (e.g. `convert in.jpg -resize 2000x2000\> -quality 82 out.jpg`) to keep the repo small.
- Credit photos taken by partners via `photoCredit` in `programs.ts`.

## Commands

- `npm run dev`: local dev server at http://localhost:4321
- `npm run check`: type check (must pass with 0 errors)
- `npm run build`: production build into `dist/`
