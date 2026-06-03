# Arnav Kumar Portfolio

Modern, responsive, single-page developer portfolio for Arnav Kumar, built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

## What it includes

- Premium light-theme UI with soft blue and purple gradients
- Glassmorphism cards and smooth section transitions
- Hero, About, Education, Experience, Skills, Projects, Certifications, Achievements, and Contact sections
- Active navbar highlighting, scroll progress, back-to-top button, theme toggle, and animated counters
- SEO-friendly metadata, `robots.txt`, `sitemap.xml`, and browser icon
- In-browser resume download button

## Local development

1. Install dependencies: `npm install`
2. Run the app: `npm run dev`
3. Open `http://127.0.0.1:3000`

## Production build

1. Run `npm run build`
2. Confirm the build succeeds before deploying

## Deploying to Vercel

Vercel is the simplest hosting path for a Next.js portfolio.

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` in Vercel to your production URL after the first deploy.
4. Redeploy so canonical URLs, sitemap, and social metadata point to the live site.

## Environment variable

Set this in your hosting provider:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If you do not set it, the app falls back to `http://localhost:3000` for local development.
