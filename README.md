# studioMASOA

A responsive, single-page portfolio concept for a boutique marketing studio. Built with Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

Requirements: Node.js 20.9 or later and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |

Run `npm run build` before `npm run start`.

## Page and interactions

- The page includes a full-screen menu, hero, studio introduction, expandable services, selected work, enquiry form, and footer.
- On larger screens, the work index updates a project preview; on mobile, projects are presented as swipeable cards.
- The enquiry form validates in the browser and displays a demo confirmation. It does not send or store submissions.
- Motion respects the user's reduced-motion preference.
- Project names, descriptions, and some body copy are placeholders. The portfolio images are stock photography, not client work.

## Brand assets and content

- `public/images/logo-transparent.png` is used in the hero.
- `public/images/logo-name-transparent.png` is used in the header and menu.
- `public/images/logo-monogram-transparent.png` is used in the footer and as the source for `app/favicon.ico`.
- `lib/content.ts` contains the service and work sample content. `lib/validate.ts` contains enquiry form validation.
- The palette uses cream `#F8F3EF`, brown `#684B3E`, and supporting sage, taupe, blue, and green tones.

The Instagram and WhatsApp links currently point to their general homepages. Replace them with studio profile URLs when available. The footer email is `hello@masoa.co`.

### Stock photo credits

Images are local crops downloaded from Unsplash and selected to carry the moodboard's muted greens, stone, sand, and warm neutrals. Attribution is included as a courtesy.

- Hero coast, Andrew Charney: [photo-1496023328036-6792ef27a543](https://images.unsplash.com/photo-1496023328036-6792ef27a543)
- Olive tree, Manu B: [photo-1631642055239-fef5903bcdcd](https://images.unsplash.com/photo-1631642055239-fef5903bcdcd)
- Stone staircase, Alesia Kazantceva: [photo-1601993957728-1e56ab70c5a8](https://images.unsplash.com/photo-1601993957728-1e56ab70c5a8)
- Botanical backdrop, Ajit Singh: [photo-1610653216265-74079d187414](https://images.unsplash.com/photo-1610653216265-74079d187414)
- Green lounge, Boshoku: [photo-1549814594-8da7f9effb61](https://images.unsplash.com/photo-1549814594-8da7f9effb61)

## Fonts and publishing

Lovelace is loaded locally from `fonts/Lovelace-Regular-TRIAL.ttf` and `fonts/Lovelace-Italic-TRIAL.ttf`. The `fonts/` and `trial/` directories are excluded from Git, so provide the licensed font files at the expected paths in any fresh checkout or deployment environment before building. Body and accent text use system sans-serif fallbacks.

Before publishing, provide the licensed fonts, replace sample copy and stock imagery with final studio content, and connect the enquiry form to a submission service if enquiries need to be delivered.
