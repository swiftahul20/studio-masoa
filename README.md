# studioMASOA homepage concept

A responsive one-page concept for a boutique marketing studio, built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run lint` and `npm run build` to check the source and create a production build.

## Decisions

- The page uses an editorial layout with Lovelace for large display text and a system sans-serif for body copy. Lovelace is loaded locally from `fonts/`.
- The palette follows the supplied moodboard. Cream and sage use the swatches rather than the mismatched labels shown on the board. Brown is `#684B3E`, darkened from the sampled `#725547` so small text also passes AA on the blue and taupe sections.
- The brand dot is reserved for a section marker. The large `SM` wordmark is a text placeholder, not a final logo.
- Motion is limited to the hero entrance, expandable service rows, and work tile hover/tap feedback. The page respects reduced-motion preferences.
- The enquiry form validates fields in the browser and shows an explicit demo confirmation. It does not send or store form data.

## Placeholders and assets

Headings, project names, and descriptions are placeholders. The hero and sample project tiles use Unsplash stock photographs as visual concepts, not as evidence of client work. Each tile is labeled as a sample and stock image.

The starter SVG assets are unused. Footer links point to the Instagram and WhatsApp homepages because studio-specific profile URLs were not supplied.

### Stock photo credits

The images are local crops downloaded from Unsplash and selected to carry the moodboard's muted greens, stone, sand, and warm neutrals. The [Unsplash License](https://unsplash.com/license) allows commercial and noncommercial use without required attribution. Photographer credit is included here as a courtesy.

- Hero coast, Andrew Charney: [photo-1496023328036-6792ef27a543](https://images.unsplash.com/photo-1496023328036-6792ef27a543)
- Olive tree, Manu B: [photo-1631642055239-fef5903bcdcd](https://images.unsplash.com/photo-1631642055239-fef5903bcdcd)
- Stone staircase, Alesia Kazantceva: [photo-1601993957728-1e56ab70c5a8](https://images.unsplash.com/photo-1601993957728-1e56ab70c5a8)
- Botanical backdrop, Ajit Singh: [photo-1610653216265-74079d187414](https://images.unsplash.com/photo-1610653216265-74079d187414)
- Green lounge, Boshoku: [photo-1549814594-8da7f9effb61](https://images.unsplash.com/photo-1549814594-8da7f9effb61)

## Fonts and licensing

The `trial/` font files are local trial files and are excluded from Git. The two Lovelace files used by the app are also kept local in `fonts/` and excluded from Git. The owner confirmed the Lovelace web licence for the intended deployment. A fresh checkout still needs licensed Lovelace files at those paths to build. Satoshi and Open Sans files were not provided, so the body and accent styles use system sans-serif fallbacks.

Deployment is paused at the owner's request. Confirm that the deployment checkout contains the licensed font files before publishing.

## Local QA

The production build and ESLint pass. A Lighthouse 12.8.2 audit of the updated local production build reported Performance 80, Accessibility 100, Best Practices 100, and SEO 100. This was one lab run on localhost, not field data or a Web Vitals result.

Browser checks covered 360, 768, and 1440 pixel viewports with no horizontal overflow, all five images loading with alt text, eager/high-priority loading for the hero, lazy loading for work images, service accordion activation with Space, and valid form submission with Enter. Reduced-motion mode was enabled and respected. The form confirmation is a demo and sends nothing.

## Reference note

The moodboard's cream and sage hex labels do not match their displayed swatches. This concept uses the sampled swatch values: cream `#F8F3EF`, sage `#DBD7CB`. The brown token is adjusted as described above for text contrast.
