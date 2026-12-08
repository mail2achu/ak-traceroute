# Achyuth's website

Built with Astro (free, open source). Hosted free on GitHub Pages.

## Everyday use: two commands

| What | Command | Or double-click |
|---|---|---|
| Preview your changes | `npm run dev`, then open http://localhost:4321 | `Preview website.bat` (Windows) / `Preview website.command` (Mac) |
| **Publish to the live site** | `npm run publish` | `Publish website.bat` (Windows) / `Publish website.command` (Mac) |

`npm run publish` checks the site for errors, saves your changes and uploads them. Your live site updates 1–2 minutes later. If something is broken, nothing is published and it tells you what to fix.

Optional message: `npm run publish -- "Added AI-102 certification"`

## What to edit

- **Certifications, jobs, skills, intro:** `src/data/profile.ts`
- **New blog post:** copy `src/content/posts/hello-world.md`, rename it and edit it
- **Photo:** put `profile.jpg` in `public/`, then set `photo: "/profile.jpg"` in `profile.ts`

## First-time setup (once)

1. Install **Node.js (LTS)** from nodejs.org and **Git** from git-scm.com.
2. Create an empty **public** repository on github.com (no README).
3. In this folder run `npm install`, then `npm run setup`, and answer the 2 questions (your domain and your repository URL).
4. On GitHub: **Settings → Pages → Source: GitHub Actions**, then add your custom domain and tick **Enforce HTTPS**.
5. At your domain registrar's DNS settings, add:
   - A `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME `www` → `your-username.github.io`
