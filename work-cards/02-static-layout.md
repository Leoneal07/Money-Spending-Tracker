# Work Card 02 — Static Layout

## Goal

Build the static UI shell with placeholder content: the add/edit form, the this-month summary block, and the entry list area — all styled per `design.md`. No real data or behavior yet.

## Inputs

- `design.md` (layout rules, component style, mobile stacking)
- `architecture.md` (component map)
- `build-blueprint.md`

## Files likely touched

- `src/App.jsx`
- `src/components/SpendingForm.jsx`
- `src/components/MonthSummary.jsx`
- `src/components/EntryList.jsx`
- `src/components/EntryRow.jsx`
- `src/components/EmptyState.jsx`
- `src/styles.css`
- `src/lib/categories.js` (fixed category list only)

## Instructions for the coding agent

- Create the component files listed. They render layout only; props/wiring come later.
- Form: labeled inputs for amount, category (select from `categories.js`), note, date, and a primary button "Add expense". Inputs are not wired yet.
- Summary: static "This month total" heading with a placeholder value (e.g. an em dash or 0.00 clearly from no data yet).
- List: render one or two clearly fake placeholder rows ONLY if you mark them; better to render `EmptyState` text "No spending logged this month yet — add your first one above."
- Apply calm styling from `design.md`: white bordered cards, muted neutrals, one accent, generous spacing, flat buttons, no gradients.

## What not to do

- Do not store, save, or compute anything yet.
- Do not add real fake spending data presented as real.
- No gradients, bright colors, 3D, or gradients.

## Done when

- The page shows: header → form → summary → list/empty-state in one column.
- All controls are visible and clearly labeled.
- Styling matches the calm + official direction.

## Verification steps

- View the page at desktop width.
- Confirm sections appear in order: form, summary, list/empty state.
- Design check: form placement, card style, input style, primary button, and empty state follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- The page shows a form, a summary area, and a list/empty-state area.
- All form inputs and the "Add expense" button are visible and labeled.
- Nothing looks bright/harsh or crowded (calm look).

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If layout breaks or controls are missing/hidden, stop and report what you see.

## Status
Not started
