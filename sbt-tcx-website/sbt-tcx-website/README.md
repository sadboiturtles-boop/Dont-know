# SBT · TCX — Next.js + Tailwind

A minimal, fast landing site for **Sadboiturtles** & **The Console Xplosion**.

## Quick Start

```bash
# 1) Install deps
pnpm i   # or npm i / yarn

# 2) Dev
pnpm dev # http://localhost:3000

# 3) Build
pnpm build && pnpm start
```

## Deploy to Vercel
1. Push this folder to a Git repo (GitHub, GitLab, etc.).
2. Import the repo in Vercel.
3. Framework Preset: **Next.js** (auto-detected).
4. No extra build settings needed.

## Customize
- Update site name/description in `lib/seo.ts`
- Replace images in `public/`
- Edit socials in `app/links/page.tsx`
- Global styles in `styles/globals.css`

## Tech
- Next.js 14 (App Router)
- Tailwind CSS 3
- TypeScript
