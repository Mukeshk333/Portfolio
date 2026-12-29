# Mukesh K — Cybersecurity Portfolio (React + Vite)

Ocean-themed SOC-analyst portfolio: React 18 + Vite, separate JS modules,
real sea-video background with 3D canvas fallback, hash-routed detail
pages and **Meow**, the sandbox cat bot.

## Local run
```
npm install
npm run dev      # http://localhost:5173
```

## Deploy (GitHub Pages — repo Mukeshk333/Portfolio)
- `.github/workflows/deploy.yml` builds and deploys automatically on every push to `main`.
- One-time: repo **Settings → Pages → Source: GitHub Actions**.
- Live at https://mukeshk333.github.io/Portfolio/

## Edit content
- `src/data/content.js` — the DATA-BOX: experience, leadership, projects, certifications.
- `src/lib/knowledge.js` — everything **Meow** knows (add entries: `{ k:[keywords], a: fn }`).
- Sections 01–04 (hero/objective/skills/education) are JSX in `src/components/`.
