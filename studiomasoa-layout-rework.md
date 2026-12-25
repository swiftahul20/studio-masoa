# studioMASOA: layout rework

## Mobile (fix first)
- [ ] **Header overlaps the hero:** "SM" logo, eyebrow text and large "SM" sit on top of each other. Add top padding to the hero (about `6rem` plus the safe-area inset).
- [ ] **Images missing in hero and work cards:** open in a normal browser, scroll the page and check the Network tab. If it is only lazy loading in the screenshot, recapture after scrolling. Load the hero image eagerly (`priority`, or `preload` on Next.js 16).
- [ ] **Letter form:** stack each sentence with a full-width field below it. Remove the lone full stops.
- [ ] **Optional field:** make it full width, with "optional" as small text underneath.
- [ ] **Message and service spacing:** add more space between the pills and "Here’s a bit more".
- [ ] **Send button:** full width, pill shape.
- [ ] **Menu button:** keep a solid pill background so it stays readable while scrolling.
- [ ] **Footer:** stretch "SM" to full width.
- [ ] **Section spacing:** reduce the gap between services and selected work.

## Desktop
- [ ] **Work preview:** fill the column, `4/5` ratio, arched top (`rounded-t-full`).
- [ ] **Form blanks:** wider, especially email (about `18ch` or more).
- [ ] **Send button:** align with the message line, pill shape.
- [ ] **Hero:** align the bottom of the image with the left column, or try the arch.
- [ ] **Footer:** full-width "SM", close the gap before the dot after "talk".
- [ ] **Section spacing:** tighten padding between services and work, or add a thin divider.
- [ ] **Optional field:** remove "(optional) ." and use small text under the blank.

## Check after
- [ ] 360, 390, 768 and 1440 px
- [ ] Menu open on mobile
- [ ] Form errors and success state on mobile
- [ ] Screenshots from a production build (no Next.js dev badge)
