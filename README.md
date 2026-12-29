# Portfolio

Lucio Orlando's portfolio: one scroll page in English, German and Spanish. Built with Astro and TypeScript.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # checks the types, then writes dist/
pnpm preview  # shows the finished build
pnpm test     # builds, then tests all languages on desktop and phone size
```

| Where | What |
|---|---|
| `src/i18n/en.ts`, `de.ts`, `es.ts` | All texts, one file per language. When a text is missing in one of them, `pnpm build` stops and names it. |
| `src/data/projects.ts` | Projects and portraits: colours, pictures, order. The steps for adding a project are at the top of the file. |
| `src/data/profile.ts` | CV and world trip: dates, names and places |
| `src/pages/`, `src/components/` | The page and its parts. English is at `/`, German at `/de/`, Spanish at `/es/`. |
| `src/data/about.ts`, `src/pages/robots.txt.ts`, `sitemap.xml.ts` | What search engines read. Made from the data and texts above. |
| `src/scripts/` | Scroll scenes, map, CV page and language switch |
| `src/cv/` | Puts the CV together for typst: the PDFs and the shortened sheet in the typst-swiss chapter |
| `cv/` | The two typst templates and their font |
| `drafts/` | Earlier designs. Not part of the page and not in Git. |
| `public/` | Pictures, icons, the preview picture for shared links per language, the map outlines and the licences of fonts and map |

## CV

The page and the three PDFs share `src/data/profile.ts` (dates, employers, skills, languages). The wording is in `src/i18n`: `cv` for the page, `pdf` for the PDFs, `sheet` for the typst-swiss chapter. `pnpm dev` and `pnpm build` make the documents themselves, so there is nothing to export by hand.

This needs [typst](https://typst.app) (`brew install typst`) and typst-swiss 0.10.1 as the local package `@local/swiss`.

## Tests and deployment

The tests in `tests/` open the finished build in Chromium. If its browser is missing: `pnpm exec playwright install chromium`.

`.github/workflows/site.yml` tests every push. Pushes to `main` also go online on GitHub Pages, once `PORTRAIT_NOTE` in `src/data/projects.ts` is `false`. To use a newer typst-swiss, change the version in `cv/*.typ` and in the workflow; it has to exist as a release tag.
