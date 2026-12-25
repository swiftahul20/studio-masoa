# studioMASOA: enquiry form rework

## Concept: a letter the visitor fills in

```
Hi studioMASOA, my name is ________
and I’m from ________ (optional).

I’d love some help with
( Brand strategy ) ( Content ) ( Social media ) ( Campaigns )

Here’s a bit more:
_______________________________________

You can reach me at ________________ .

                              ( Send • )
```

## Design
- **Type:** large Lovelace for the sentence, Satoshi for typed text.
- **Fields:** underlines only. The underline darkens and thickens on focus.
- **Services:** tappable pills, with a dot on the selected one.
- **Errors:** short message under the line, such as "Please add your email".
- **Success:** letter fades into a thank-you note marked as a demo.
- **Background:** cream or sage instead of blue.
- **Mobile:** each blank on its own line.

## Build (mainly `Enquiry.tsx`)
- [ ] Give every blank a real `<label>` (can be visually hidden)
- [ ] Build pills as radios with `name="service"`, a `value` each and none preselected
- [ ] Keep field names: `name`, `email`, `brand`, `service`, `message`
- [ ] If using `FormData`, read service with `String(formData.get("service") ?? "")`
- [ ] Point error focus for `service` to the first radio
- [ ] Set `aria-invalid` and `aria-describedby` for errors
- [ ] Add `noValidate` to the `<form>`

Assumes `validate.ts` takes a plain object of values.

## Test
- [ ] Empty submit
- [ ] Bad email and short message
- [ ] All valid
- [ ] Keyboard only
