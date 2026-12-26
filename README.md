# Saurabh Singh — Personal Portfolio

Premium, dark-first Software Engineer portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and **Recharts**.

## Highlights

- **Dark / Light Theme** with persisted preference and high-contrast accessible styling.
- **Interactive SkillBridge AI Preview** running the exact Levenshtein (`> 0.75`) weighted scoring formula from `SkillBridge-AI/backend/services/skillMatcher.js`.
- **Interactive ResQRoute Pathfinding Lab** executing Dijkstra vs. A\* live in the browser with road closures and traffic congestion toggles, paired with the actual Chandigarh screenshot (`71,656` nodes, `15.01 ms`).
- **Full Engineering Case Studies** (`/projects/:slug`) for all 5 repositories with architecture schematics, documented benchmark charts, implemented vs. planned features, and copyable source snippets.
- **Problem Solving & GitHub Activity** displaying verified LeetCode/GeeksforGeeks snapshots alongside live GitHub API integration with graceful fallback.
- **Centralized Configuration** — update links, resume, and verified stats in `src/data/profile.ts` and project details in `src/data/projects.ts`.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Push to GitHub

Open a terminal inside this `portfolio/` folder and run:

```bash
git init
git add .
git commit -m "Initial commit: Saurabh Singh portfolio"
git branch -M main
git remote add origin https://github.com/singhsaurabh0007/<your-repo-name>.git
git push -u origin main
```

> `.gitignore` already excludes `node_modules/` and `dist/` so only clean source files are uploaded.

## Deploy on Render (Static Site)

1. Go to [Render Dashboard](https://dashboard.render.com) → **New +** → **Static Site**.
2. Connect your GitHub repository.
3. Use these exact settings (also included automatically in `render.yaml`):
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Under **Redirects/Rewrites**, add one rule so refreshing `/projects/:slug` works cleanly:
   - **Source:** `/*`
   - **Destination:** `/index.html`
   - **Action:** `Rewrite`
5. Click **Create Static Site**.

## Updating Content

- **Links, Email, Resume, Skills, Verified Coding Stats:** `src/data/profile.ts`
- **Project Case Studies & Code Snippets:** `src/data/projects.ts`
- **Project Images:** `public/images/`
