# studioMASOA homepage concept: build plan

## Overview
- **Goal:** a responsive, functional one-page homepage that translates the brand reference.
- **Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion.
- **Concept:** editorial magazine feel, with the brand dot as the recurring detail.
- **Brand context:** boutique marketing agency (organic content, social media, campaigns). Source: masoa.co.

## Scope
- **In:** hero, intro, services preview, selected work preview, enquiry form with validation.
- **Out:** sending the form, CMS, extra pages, final copy, final logo.
- **Placeholders:** lorem ipsum for body copy, headings and project names; large "SM" text as the logo. Navigation, buttons, form labels and error messages stay in plain English so the page can be tested.

## Design tokens

| Token | Value | Use |
|---|---|---|
| cream | `#F8F3EF` | page background |
| brown | `#684B3E` | text, logo, buttons, enquiry background |
| sage | `#DBD7CB` | alternate section background |
| taupe | `#D5C5B8` | decorative blocks |
| blue | `#C4D6D6` | accent |
| green | `#CBD2B1` | accent |

- Values are sampled from the reference image. The cream and sage hex labels on the board don't match their swatches.
- Brown is darkened from the reference sample to meet WCAG AA contrast on the blue and taupe surfaces.
- Put small text only on cream, sage or brown (cream text). Keep it off taupe and green, where contrast is too low.

| Role | Font | Spacing (assumed from the board, adjust by eye) |
|---|---|---|
| H1 | Lovelace Regular | -0.099em |
| H2 | Lovelace Italic | -0.099em |
| H3 | Satoshi Medium, uppercase | 0.088em |
| Accent | Open Sans Condensed | -0.03em |
| Body | Satoshi Medium | 0.03em |

## Structure
```
app/         layout.tsx, page.tsx, globals.css
components/  Header, Hero, Intro, Services, Work, Enquiry, Footer
lib/         content.ts, validate.ts
fonts/       Lovelace, Satoshi
public/      images/
```

## Phase 1: Setup and foundation
- [x] Create the Next.js project with TypeScript and Tailwind
- [x] Install `framer-motion`
- [x] Load Lovelace locally; Satoshi and Open Sans remains pending because no licensed font files are available
- [x] Add colour and font tokens in `globals.css`
- [x] Add `content.ts` with placeholder data
- [x] Keep trial font files out of any public repo

**Done when:** a test page shows every colour and type style correctly.

## Phase 2: Static sections (mobile first)
- [x] Header with "SM" logo and anchor links
- [x] Hero: large "SM", headline, one tall image
- [x] Intro: short text with generous space
- [x] Services: brand strategy, content, social media, campaigns
- [x] Selected work: 4 sample projects in an uneven grid
- [x] Footer with Instagram and WhatsApp links

**Done when:** the page works at 360, 768 and 1440 px with no sideways scrolling.

## Phase 3: Enquiry form
- [x] Fields: name, email, brand (optional), service, message
- [x] Rules in `validate.ts`: required fields, email format, message length of at least 10 characters
- [x] Show errors under each field and move focus to the first one
- [x] On valid submit, show a clearly labelled demo confirmation (nothing is sent)

**Done when:** empty, invalid and valid submissions all behave correctly by keyboard alone.

## Phase 4: Motion
- [x] Gentle hero reveal on load
- [x] Services rows expand on tap or click
- [x] Subtle image zoom on work tiles
- [x] Respect the reduced-motion setting

**Done when:** all content is usable with motion turned off.

## Phase 5: QA and submission
- [x] Check keyboard focus, alt text and contrast
- [x] Optimise images with `next/image`
- [x] Run Lighthouse and a production build
- [ ] Deploy (suggested: Vercel), after confirming the font terms allow it
- [x] Write a README: decisions, placeholders, hex mismatch, font licence status

**Done when:** the live link works on a real phone and the README is complete.

The owner approved stock image sourcing and confirmed the Lovelace web licence. Post-image local QA is complete. Deployment remains paused at the owner's request.

## Open items
- [ ] Submission deadline
- [x] Image source (owner approved Unsplash stock)
- [x] Lovelace licence for a deployed site (owner confirmed)
