# AI Agent Engineer Portfolio

A responsive portfolio built with React, TypeScript, Vite, Tailwind CSS v4, Motion and React Router.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
src/
├── components/       # Reusable interface components
├── data/             # Typed project content and site configuration
├── layouts/          # Shared page shell
├── pages/            # Route-level pages
├── sections/         # Homepage sections
├── styles/           # Global styles and design tokens
├── App.tsx           # Route definitions
└── main.tsx          # Application entry point
```

## Project pictures
1. Put picture files in `public/images/projects/`. Use WebP or JPEG, about 1280px wide and under 200 KB each.
2. Open `src/data/projects.ts` and add the paths to the `images` list of a project. The first path is the card picture. All paths show in the carousel on the project detail page.

Example:
```ts
images: [
  "/images/projects/real-estate-ai-assistant-1.webp",
  "/images/projects/real-estate-ai-assistant-2.webp",
  "/images/projects/real-estate-ai-assistant-3.webp",
  "/images/projects/real-estate-ai-assistant-4.webp",
],
```
If a project has no pictures, its card and detail page keep the illustrative icon drawing.

## Before publishing
1. Confirm the preferred public display name.
2. Confirm the GitHub profile URL.
3. Add LinkedIn only if it should appear.
4. Confirm whether the supplied WhatsApp number may be displayed publicly.
5. Verify project features, status, technology labels, screenshots, repository links and demos.
6. Replace illustrative CSS project visuals with authentic screenshots where available.
7. Review the page title and metadata in `index.html`.

Unconfirmed contact destinations are intentionally left unset in `src/data/siteConfig.ts`; the interface does not publish them by default.

## Deployment
This is a static frontend and can be deployed to a static hosting provider. Configure SPA fallback/rewrites so direct visits to `/projects/:slug` serve `index.html`.

## Verification note
This refactor was prepared from the uploaded starter source. No local dependency installation, development server, TypeScript check or production build was run as part of this delivery. Run `npm run build` locally and share any output if you want help resolving errors.
