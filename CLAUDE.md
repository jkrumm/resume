# Resume - Project Instructions

## Tech Stack

- **Framework**: Astro 5 (SSG)
- **Styling**: Tailwind CSS v4 (via @tailwindcss/vite)
- **Runtime**: Bun
- **PDF**: Puppeteer
- **Hosting**: Cloudflare Pages

## Project Structure

```
src/
├── components/     # Astro components (CV.astro, Header.astro, etc.)
├── data/           # resume.json + env.ts (gitignored)
├── layouts/        # A4Layout.astro
├── pages/          # index.astro + sensitive/index.astro
└── styles/         # global.css with Tailwind
scripts/
└── generate-pdf.ts # Puppeteer PDF generation
```

## Commands

- `bun dev` - Development server
- `bun run build` - Build static site
- `bun run build:pdf` - Build + generate PDFs
- `bun run pre` - Format + lint + type-check (pre-commit)

## Key Patterns

### Dual-Version CV

- Public (`/`): No sensitive data, "Contact Me" button
- Sensitive (`/sensitive/`): Full contact details
- Single source: `CV.astro` with `sensitive` prop

### A4 Paper Layout

- 210mm max-width, 297mm min-height
- Print: No margins, `@page { size: A4; margin: 0; }`
- Background colors: `-webkit-print-color-adjust: exact`

### Sensitive Data

- Stored in `src/data/env.ts` (gitignored)
- Template at `src/data/example.env.ts`
- Import only in sensitive page

## Tailwind v4 Setup

- Uses `@tailwindcss/vite` plugin (NOT @astrojs/tailwind)
- CSS: `@import "tailwindcss";`
- Custom theme in `@theme {}` block

## Validation

Run before committing:

```bash
bun run pre
```

This runs: format → lint:fix → tsc
