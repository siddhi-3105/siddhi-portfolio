# Siddhi Kshirsagar – Cybersecurity Portfolio

Floral pastel portfolio built with React 19, Vite and Tailwind CSS v4 (plus a hand-written theme file). No backend or database is needed.

## Run locally
Requires Node.js 18+.
```bash
npm install        # or: pnpm install
npm run dev        # http://127.0.0.1:5173
```

## Production build
```bash
npm run build      # outputs ./dist
npm run preview    # test the build locally
```

## Deploy
Upload the `dist` folder, or connect the repository, to Netlify, Vercel, GitHub Pages or Cloudflare Pages.
Build command: `npm run build` · Publish directory: `dist`.
After deploying, set your real URL in `index.html` (canonical, og:url, og:image) and add a 1200×630 `public/og-image.jpg`.

## Customise
- **All content** (profile, experience, projects, skills, certifications): `src/data/portfolio.ts`
- **Colours / look**: `src/styles/theme.css` (palette variables at the top)
- **Petal animation**: `src/components/Petals.tsx` (count, size, speed). It is hidden automatically for visitors with "reduce motion" enabled.
- **Resume**: replace `public/Siddhi_Kshirsagar_Resume.pdf` with your own file (keep the name).
- **Certificate links/images**: add a `link` field to any item in `certGroups`.
- **Email / phone**: `profile` in `src/data/portfolio.ts`.

## Structure
```
public/        favicon, resume PDF, images
src/components Nav, Petals, Section, ProjectModal, Emblem
src/sections   Hero, About, Experience, Projects, Skills, Certs, Contact
src/data       portfolio.ts (all content)
src/styles     theme.css
```

## Palette
Soft Coral #FFA29E · Terracotta #D1823C · Dusty Coral #D26259 · Peach #FFB875 · Olive #B7B16B
