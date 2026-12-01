# Work Card 04 — Update and Delete Item

## Goal

Add edit and delete for a spending entry, with clear affordances per `design.md`.

## Inputs

- `architecture.md` (editingId, update/delete)
- `design.md` (edit/delete control style)
- `build-blueprint.md`

## Files likely touched

- `src/App.jsx` (editingId, updateEntry, deleteEntry)
- `src/components/SpendingForm.jsx` (prefill when editing, "Save changes" button)
- `src/components/EntryRow.jsx` (Edit and Delete buttons calling handlers)
- `src/styles.css`

## Instructions for the coding agent

- `App`: add `editingId`; `startEdit(id)` fills the form; `updateEntry(id, changes)`; `deleteEntry(id)`; clear `editingId` after save/cancel.
- `SpendingForm`: when editing, prefill fields, change primary button to "Save changes", include a quiet "Cancel" that exits edit mode.
- `EntryRow`: Edit is a quiet secondary button; Delete is quiet until destructive (muted red) per `design.md` — labeled, not tiny icon-only.
- Keep totals/breakdown derived so edits and deletes update them immediately.

## What not to do

- No `localStorage` yet (card 05).
- No confirmation modal complex flow; a simple, clear delete is fine (a plain confirm is acceptable).
- Do not break add behavior.

## Done when

- Editing an entry changes its values and updates totals.
- Deleting an entry removes it and updates totals; deleting the last entry shows empty state.

## Verification steps

- Edit an entry's amount → row and total update.
- Delete an entry → row disappears, total/breakdown update.
- Delete the last entry → empty state shows.
- Design check: Edit/Delete controls, editing state, and delete affordance follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- Edit an entry and confirm the change and updated total.
- Delete an entry and confirm it disappears and totals update.
- Delete all entries and confirm the empty state appears.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If edit or delete corrupts the list or totals, stop and report.

## Status
Not started
