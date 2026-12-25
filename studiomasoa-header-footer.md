# studioMASOA: header and footer rework

## Header: floating, with no bar

```
  SM                              ( Menu • )

  opened (full screen, brown):
  SM                              ( Close • )
      Intro •
      Services                [image preview]
      Work
      Enquire                    IG · WhatsApp
```

- "SM" and a small pill button float over the page with no background strip or border.
- Menu opens a full-screen overlay with large Lovelace links.
- The dot moves to the link on hover or focus.
- Trade-off: desktop visitors need one extra click.
- Alternative: a small centred pill of links that appears after the hero.

## Footer: closing poster

```
┌──────────────────────────────────────┐  brown
│ Lorem ipsum,                         │
│ let’s talk •            Back to top ↑│
│                                      │
│ Instagram     WhatsApp      Email    │
│                                      │
│  S        M   (full width, cropped   │
│               slightly at the bottom)│
└──────────────────────────────────────┘
```

A giant "SM" ends the page and mirrors the hero.

## Also fix
- [ ] Loosen italic heading spacing from `-0.099em` to about `-0.04em`, add a little `word-spacing`, and adjust by eye.

## Build
- [ ] Update `Header.tsx` and `Footer.tsx`
- [ ] Animate the overlay with Framer Motion
- [ ] Handle focus and Escape to close
- [ ] Respect the reduced-motion setting

## To decide
- [ ] Full-screen menu or always-visible pill
