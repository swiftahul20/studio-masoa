# studioMASOA: selected work rework (editorial index)

## Layout

```
Selected work •        sample projects, stock imagery

Sample project one   •      ┌─────────────────┐
Social · Content            │                 │
─────────────────────       │   large arched  │
Sample project two          │   preview       │
Brand strategy              │                 │
─────────────────────       │                 │
Sample project three        └─────────────────┘
Campaign
─────────────────────
Sample project four
Content
```

## Behaviour
- **Desktop:** hover or focus crossfades the preview and moves the dot. The preview stays in view.
- **Mobile:** swipeable row of tall cards, with the next one peeking in.
- **Labels:** one note in the section header replaces the labels on each tile.
- **Background:** cream or sage, to stay separate from the brown footer.

## Data (`content.ts`)
Each project needs: `id`, `title`, `category`, `description`, `image`, `alt`.

Use lorem ipsum for descriptions.

## Build (mainly `Work.tsx`)
- [ ] Add the fields above to `content.ts`
- [ ] Track the active project in state, first one by default
- [ ] Update it on both hover and keyboard focus
- [ ] Make each row a `<button>` with `aria-pressed`, and update it on tap too (for touch tablets)
- [ ] Crossfade images with `AnimatePresence`
- [ ] Use a sticky preview with an arched top
- [ ] Build the mobile row with CSS `scroll-snap`
- [ ] Respect the reduced-motion setting

## Test
- [ ] Hover and keyboard focus show the matching image
- [ ] Tablet tap works
- [ ] 360 px swipe has no page-level sideways scroll
- [ ] No layout jump while images change
