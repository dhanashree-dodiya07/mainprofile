<<<<<<< HEAD
# Dhanashree Dodiya — Portfolio

Portfolio of Dhanashree Dodiya, Full Stack Developer. Live: https://builtbyd.vercel.app/

## Run it

```bash
npm install      # once — installs Vite and everything else into node_modules
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

Always start the site with `npm run dev`. Typing `vite` on its own only works if Vite is installed globally.

## Design system

| | |
|---|---|
| Concept | Single page, light only: frosted-glass cards, tilt-on-hover, quiet particle hero, filterable projects |
| Colour | Cream `#faf6f1` · Espresso `#3b2a23` · Rose `#b5736b` / `#9a5750` · Coffee `#8b6b57` · Blush `#f0dad2` (see `tailwind.config.js`) |
| Type | Archivo Variable for everything (self-hosted in `public/fonts/`) |
| Styling | Tailwind CSS; shared pieces (`glass-card`, `glass-pill`, `btn-primary`, `eyebrow`, `tag`) live in `src/index.css` |

## Where things live

```
src/data/content.ts        ← every piece of copy: projects, skills, education, links (edit here)
src/sections/              Hero, Stats, About, Education, Skills, Projects, Contact
src/components/            Header (+ mobile menu), Footer, SectionHeader, Reveal, Tilt, ParticleField
src/pages/                 Home (assembles the sections), NotFound
src/assets/portrait/       optimised portrait (AVIF/WebP/JPG at 480/760/1080w)
public/                    résumé PDF, Archivo font, favicon, og-image, robots.txt, sitemap.xml
```

### Adding a project
Add an entry to `projects` in `src/data/content.ts`; it appears in the Projects grid and its filter automatically.

## Accessibility & performance notes

- `prefers-reduced-motion`: no reveals, tilt or ticker motion; the particle hero draws one still frame.
- The particle canvas pauses when off-screen or when the tab is hidden.
- Old `/projects` and `/contact` links redirect to the matching section of the single page.
- The contact form posts to FormSubmit (`formsubmit.co`) at the owner's address, same as before.
=======
# mainprofile
>>>>>>> ea3f70134415de97df1c6b1106fbf6e8cb3c9163
