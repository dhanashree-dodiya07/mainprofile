# Dhanashree Dodiya — Portfolio Website

A responsive, three-page personal portfolio built with React, TypeScript, and Vite.

## Pages

- **Home** — Hero with typewriter role animation, About, Skills & Technologies, Featured Projects, and a contact CTA.
- **Projects** — Filterable grid of all six projects (Full Stack / AI-ML) with Code and Live Demo links.
- **Contact** — Contact form that opens the visitor's email client pre-filled with the owner's address, plus social links.

## Tech Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- lucide-react (icons)

## Prerequisites

- [Node.js](https://nodejs.org/) version 18 or higher
- npm (comes bundled with Node.js)

## Installation

1. **Clone or download the project**

   ```bash
   git clone <repository-url>
   cd <project-folder>
   ```

   If you downloaded a ZIP, unzip it and open the folder in your terminal.

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Add the profile photo (optional but recommended)**

   Place your photo at `public/My_Profile_Photo.png`. The About section references this path. If the file is missing, that image area will be blank.

4. **Start the development server**

   ```bash
   npm run dev
   ```

   The site runs locally at the URL printed in the terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder. Preview it with:

```bash
npm run preview
```

## Available Scripts

| Script            | Description                                      |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Start the local dev server with hot reload       |
| `npm run build`   | Type-check and build for production into `dist/` |
| `npm run preview` | Preview the production build locally             |
| `npm run lint`    | Run ESLint                                       |
| `npm run typecheck`| Run TypeScript type checking only               |

## Project Structure

```
project/
├── public/
│   ├── Dhanashree_Resume_(2).pdf   # Resume downloaded by the "Download Resume" button
│   └── My_Profile_Photo.png        # Profile photo shown in the About section
├── src/
│   ├── assets/images/              # Reference screenshots
│   ├── App.tsx                     # All three pages and shared components
│   ├── index.css                   # Global styles and layout
│   ├── main.tsx                    # React entry point
│   └── vite-env.d.ts
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## Notes

- Navigation between pages uses URL hash routing (`#home`, `#projects`, `#contact`), so no router library is required.
- The contact form uses a `mailto:` link, so visitors need a configured email client for it to open.
- The "Download Resume" button serves the PDF located in `public/`.
