# kitronferrier.com

Personal site for Kitron Ferrier. Next.js (static export), Tailwind CSS v4, Framer Motion. English at `/`, Spanish at `/es/`.

## Run locally
npm install
npm run dev        # http://localhost:3000

## Build
npm run build      # static site in /out

## Edit content
- All copy, English and Spanish: `lib/content.ts`
- Projects page copy and demo data, English and Spanish: `lib/projects.ts`
- Sales presentation: `public/deck/index.html`
- Photos: `public/img/`
- Résumé PDF: `public/kitron-ferrier-resume.pdf`

## Redirects
`/builder/` now redirects to `/projects/` (see `vercel.json`).

## Deploy
Push to the `kitronferrier-web` GitHub repo. Vercel builds and deploys automatically.
