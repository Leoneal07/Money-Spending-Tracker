# Work Card 03 — Add Item

## Goal

Make the form actually add a spending entry to app state: validate amount, build a `SpendingEntry`, and show the new item in the list and update the summary from real data (in-memory for now).

## Inputs

- `architecture.md` (SpendingEntry shape, derived values)
- `build-blueprint.md` (Data / State / Storage Rules)
- `design.md`

## Files likely touched

- `src/App.jsx` (entries state, add handler, derived monthEntries/total/byCategory)
- `src/components/SpendingForm.jsx` (controlled inputs, submit, validation)
- `src/components/MonthSummary.jsx` (render total + category breakdown)
- `src/components/EntryList.jsx` / `EntryRow.jsx` (render entries)
- `src/lib/format.js` (currency formatting)
- `src/lib/categories.js`

## Instructions for the coding agent

- In `App`, hold `entries` state and an `addEntry` handler.
- `SpendingForm`: controlled inputs; on submit build an entry `{ id, amount, category, note, date }` (id via `crypto.randomUUID()` with a timestamp fallback).
- Validate: amount must be a positive number; show a plain-text error near the field and do not add on invalid input.
- Default date to today if empty.
- Render current-month entries in the list; show `EmptyState` when none.
- `MonthSummary`: compute total and per-category totals from real entries; format as currency via `format.js`.
- No persistence yet (refresh may lose data — that is card 05).

## What not to do

- Do not add edit/delete yet.
- Do not add `localStorage` yet.
- Do not hardcode totals or fake entries.

## Done when

- Adding a valid entry shows it in the list and updates the total and category breakdown.
- Invalid amount shows an error and adds nothing.

## Verification steps

- Add an entry (e.g. 25.00, Food, "lunch", today) → appears in list, total shows 25.00, Food breakdown shows 25.00.
- Try an invalid amount (empty or negative) → error shows, nothing added.
- Design check: input, primary button, summary total, category breakdown, and entry row follow `design.md`; no bright colors.

## Localhost test before continuing

After this card, the learner should test:

- Add a real sample expense and confirm it appears in the list.
- Confirm the total and category breakdown update to match.
- Confirm an invalid amount shows an error and adds nothing.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If totals do not match entries or errors are not shown, stop and report.

## Status
Not started
