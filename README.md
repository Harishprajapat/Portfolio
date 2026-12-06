# Harish Prajapat — Personal Developer Portfolio

An editorial, monochromatic personal developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Editorial Design System**: High-contrast dark (`#090909` / `#141414`) and paper-light (`#ECECE6` / `#171717`) section contrast, paired with **Space Grotesk**, **DM Sans**, and **DM Mono**.
- **Hero & Identity**: Above-the-fold composition combining oversized uppercase typography, direct full-stack positioning, and Harish Prajapat's portrait (`public/images/harish-profile.jpg`) with Next.js Image optimization.
- **Selected Work**: Editorial project showcases for **ApplySmart AI**, **TradeNova**, and **Wanderlust** with custom architectural UI previews, technology stacks, highlights, and configurable links.
- **About & Toolkit**: Two-column narrative and interactive, keyboard-accessible expandable skill categories (`MY TOOLKIT`).
- **Experience & Education**: Vertical editorial timeline (`THE JOURNEY`).
- **Accessible & Motion-Aware**: Semantic landmarks, keyboard focus styles, and `MotionConfig reducedMotion="user"` honoring `prefers-reduced-motion`.
- **SEO Ready**: App Router metadata, Open Graph tags, `sitemap.ts`, `robots.ts`, and `HP` monogram SVG favicon (`app/icon.svg`).

## Project Structure

```text
app/
  globals.css
  icon.svg
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  About.tsx
  Contact.tsx
  Experience.tsx
  Footer.tsx
  Hero.tsx
  MotionProvider.tsx
  Navbar.tsx
  ProjectItem.tsx
  ProjectPreview.tsx
  Projects.tsx
  Skills.tsx
data/
  portfolio.ts
public/
  images/
    harish-profile.jpg
    projects/
```

## Configuration

All personal information, project descriptions, tech stacks, experience entries, and external links are centralized in [`data/portfolio.ts`](data/portfolio.ts).

You can configure external URLs either directly in `data/portfolio.ts` or via environment variables (see [`.env.example`](.env.example)):

- `NEXT_PUBLIC_SITE_URL`: Deployed site URL (used for Open Graph, `sitemap.xml`, and `robots.txt`)
- `NEXT_PUBLIC_LINKEDIN_URL`: LinkedIn profile URL
- `NEXT_PUBLIC_GITHUB_URL`: GitHub profile URL
- `NEXT_PUBLIC_APPLYSMART_LIVE_URL` / `NEXT_PUBLIC_APPLYSMART_GITHUB_URL`
- `NEXT_PUBLIC_TRADENOVA_LIVE_URL` / `NEXT_PUBLIC_TRADENOVA_GITHUB_URL`
- `NEXT_PUBLIC_WANDERLUST_LIVE_URL` / `NEXT_PUBLIC_WANDERLUST_GITHUB_URL`

No backend server, database, or secret API keys are required to run this portfolio.

## Running Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification Scripts

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Set any optional `NEXT_PUBLIC_*` environment variables (such as `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, and project URLs) in the Vercel Project Settings.
4. Deploy — Vercel automatically detects Next.js and runs `next build`.
