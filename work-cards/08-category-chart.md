# Work Card 08 — Category Chart

## Goal

Add a simple, calm horizontal bar chart of this month's spending per category, using only real entries. No new libraries, no new data type, no storage changes.

## Inputs

- `design.md` (color rules: one accent, muted, no gradients/3D)
- `architecture.md` (derived `byCategory`)
- `build-blueprint.md`

## Files likely touched

- `src/components/MonthSummary.jsx` (render bars under the breakdown)
- `src/styles.css`

## Instructions for the coding agent

- In `MonthSummary`, for each category compute a width percentage from `value / maxCategoryValue * 100`.
- Render each row as: category label, a track (light neutral) with a filled bar (accent color), and the formatted amount.
- Keep the existing text breakdown values; the bar is a visual aid next to them.
- Bars must be readable at phone width and not rely on color alone (label + amount remain visible).
- If there are no entries, show no bars (existing hint stays).

## What not to do

- Do not add a chart library.
- Do not add gradients, multiple bright colors, or animations.
- Do not change the data model, storage, or other components.
- Do not add month switching.

## Done when

- Bars appear for each category with amounts proportional to spending.
- Total and text breakdown still match real entries.
- Layout stays calm and readable on mobile.

## Verification steps

- Add 25 Food and 5 Transport → Food bar is longer than Transport bar, amounts match.
- Delete the Food entry → Food bar disappears, Transport bar now full width.
- Design check: bar style, accent-only color, single column, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- Each category shows a bar sized to its share of spending.
- Amounts next to bars match the breakdown and total.
- On phone width the bars and labels are not cut off.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If bars do not match the amounts or the layout breaks on mobile, stop and report.

## Status
Not started
