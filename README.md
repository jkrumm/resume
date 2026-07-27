# Johannes Krumm - CV

A dual-version CV website with automated PDF generation.

> *Curriculum Vitae* — the course of a life, distilled onto a single page

[Inspiration CV](public/img.png)

## Features

- **Public version**: Contact details hidden, "Contact Me" button
- **Sensitive version**: Full contact information
- **PDF export**: Automated A4 PDF generation via Puppeteer
- **Print-ready**: Perfect print stylesheet for A4 paper

## Tech Stack

- [Astro](https://astro.build) - Static site generator
- [Tailwind CSS v4](https://tailwindcss.com) - Utility-first CSS
- [Bun](https://bun.sh) - JavaScript runtime
- [Puppeteer](https://pptr.dev) - PDF generation

## Setup

1. Clone the repository:

   ```bash
   git clone git@github.com:jkrumm/resume.git
   cd resume
   ```

2. Install dependencies:

   ```bash
   bun install
   ```

3. Create sensitive data file:

   ```bash
   cp src/data/example.env.ts src/data/env.ts
   # Edit src/data/env.ts with your contact information
   ```

4. Start development server:

   ```bash
   bun dev
   ```

## Commands

| Command           | Action                               |
|:------------------| :----------------------------------- |
| `bun dev`         | Start dev server at `localhost:4321` |
| `bun run build`   | Build static site to `./dist/`       |
| `bun run pdf`     | Build + generate PDFs                |
| `bun run preview` | Preview build locally                |
| `bun run pre`     | Format + lint + type-check           |

## Customization

### Resume Content

Edit `src/data/resume.json` with your CV information.

### Sensitive Data

Edit `src/data/env.ts` (gitignored) with your contact information:

```typescript
export const sensitiveData = {
  email: 'your.email@example.com',
  phone: '+XX XXX XXXXXX',
  address: {
    street: 'Your Street 123',
    city: 'Your City',
    postalCode: '12345',
    country: 'Your Country',
  },
};
```

## Output

After build:

- `dist/index.html` - Public CV
- `dist/Johannes_Krumm_CV.pdf` - Public PDF
- `dist/sensitive/index.html` - Sensitive CV
- `dist/sensitive/Johannes_Krumm_CV.pdf` - Sensitive PDF

## Deployment

Deploy to Cloudflare Pages:

1. Build output directory: `dist`
2. Build command: `bun run build:pdf`

### Protecting Sensitive Route

Use Cloudflare Access to protect `/sensitive/*`:

1. Go to Cloudflare Zero Trust
2. Create an Access policy for the `/sensitive/*` path
3. Configure authentication (email, PIN, etc.)

## License

MIT
