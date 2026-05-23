# Gilbert Ranchez Jr. — Portfolio

A plain **React + Vite (JavaScript)** single-page portfolio, ready to deploy on **Vercel**.

## Local dev

```bash
npm install
npm run dev
```

Open http://localhost:8080

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deploy to Vercel from GitHub

1. Push this repo to GitHub.
2. Go to https://vercel.com/new and import the repo.
3. Vercel auto-detects Vite. Defaults work, but `vercel.json` is included:
   - Build command: `vite build`
   - Output directory: `dist`
   - SPA rewrites configured
4. Click **Deploy**.

## Replace the photo

Drop your photo at `public/me.jpg` — the hero will pick it up automatically.
