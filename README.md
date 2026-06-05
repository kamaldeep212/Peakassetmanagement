# Peak Asset Management — Website Mock-up

Next.js prototype of Peak's new website. Visual mock-up for design, structure, and copy validation.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `app/` — Next.js pages (App Router)
- `components/` — UI components
- `data/` — Mock data (transactions, research, team, etc.)
- `public/` — Static assets (hero video, icons)
- `docs/` — Page copy and production brief

## Deploy on Vercel

The Next.js app lives at the **repository root** (not in a subfolder).

1. Import [github.com/kamaldeep212/Peakassetmanagement](https://github.com/kamaldeep212/Peakassetmanagement) on Vercel.
2. In **Project Settings → General → Root Directory**, leave it **empty** (or `.`).
   - If it still says `peak-mock`, clear that — the folder was removed and Vercel will 404.
3. Framework preset: **Next.js** (auto-detected).
4. Click **Redeploy** after saving.

## Reference

- Page copy: `docs/Peak_Page_Content.md`
- Production spec: `docs/Peak_Website_Brief.md`
- Agent notes: `Claude.md`
