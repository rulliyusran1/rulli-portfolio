# Rulli Yusran — Professional Portfolio

A responsive Next.js portfolio for a Senior IT Professional / Solution Architect, emphasizing AI, intelligent automation, enterprise architecture, and IT governance.

## Requirements

- Node.js 18.17+ (Node.js 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

### Option A — GitHub

1. Create a new GitHub repository, for example `rulli-portfolio`.
2. Extract this project and push the contents to the repository root.
3. Sign in to Vercel using GitHub.
4. Select **Add New → Project** and import `rulli-portfolio`.
5. Keep the detected Next.js settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: leave default
   - Install Command: `npm install`
6. Click **Deploy**.

### Option B — Vercel CLI

```bash
npm install
npm run build
npx vercel
```

Follow the prompts. For production deployment:

```bash
npx vercel --prod
```

## Before publishing

1. Add your approved CV PDF as `public/Rulli-Yusran-CV.pdf`. The résumé button currently links to this file. If you do not want to publish a CV, remove that button in `app/page.tsx`.
2. Review the employment descriptions and ensure all details are approved for public disclosure.
3. Confirm the exact official names and years of your certifications.
4. Replace `https://example.com` in `app/layout.tsx` with your final domain.
5. Add a real domain in Vercel after deployment if desired.
6. Consider adding project-specific pages, diagrams, and validated outcomes in a later iteration.

## Customize

- Main website content: `app/page.tsx`
- Visual design and responsive layout: `app/globals.css`
- Page title and SEO metadata: `app/layout.tsx`

## Notes

- The project uses Next.js App Router and does not require a database or environment variables.
- Project architecture visuals are conceptual illustrations built with CSS and icons; they do not disclose or claim to reproduce any employer's confidential infrastructure.
- The AI & Automation Governance Framework is explicitly presented as an independent portfolio concept, not an employer deployment.
- The résumé PDF is not included because it was not supplied as a separate file.
