# Work Card 05 — LocalStorage Save and Refresh

## Goal

Persist entries to `localStorage` (key `spending-entries-v1`) so they survive a browser refresh.

## Inputs

- `architecture.md` (Storage Logic)
- `build-blueprint.md` (Data / State / Storage Rules)

## Files likely touched

- `src/lib/storage.js` (load/save)
- `src/App.jsx` (load on mount, save after add/edit/delete)

## Instructions for the coding agent

- Create `storage.js` with `loadEntries()` (safe `JSON.parse`, fallback `[]`) and `saveEntries(entries)`.
- Key must be exactly `spending-entries-v1`.
- In `App`: initialize state from `loadEntries()`; call `saveEntries` after every add, edit, and delete (single save path).
- No other storage keys.

## What not to do

- No backend/database/API.
- No extra keys or cookies.
- Do not change the `SpendingEntry` shape.

## Done when

- Entries save on add/edit/delete and reload after refresh.
- Invalid/missing stored data does not crash the app (falls back to empty).

## Verification steps

- Add an entry → refresh → entry still there, totals unchanged.
- Edit an entry → refresh → change persists.
- Delete an entry → refresh → stays deleted.
- Design check: refresh proof is visible (list and totals match after reload) per `design.md`; empty state honest when cleared.

## Localhost test before continuing

After this card, the learner should test:

- Add an item, refresh the browser, and confirm it still appears.
- Edit an item, refresh, and confirm the change remains.
- Delete an item, refresh, and confirm it stays gone.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If data does not survive refresh, stop and report the browser console output.

## Status
Not started
