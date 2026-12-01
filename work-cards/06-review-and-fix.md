# Work Card 06 — Review and Fix

## Goal

Run the Review Mirror against the browser-local tool, then make the single smallest useful fix.

## Inputs

- `prompts/07-review-mirror.md`
- `project-brief.md`, `architecture.md`, `design.md`, `build-blueprint.md`
- Current running app

## Files likely touched

- Only files needed for the single smallest fix.

## Instructions for the coding agent

- Run the review checklist in `prompts/07-review-mirror.md` against the app.
- Verify: add, update, delete, `localStorage` save, refresh persistence, empty state, mobile layout, honest content.
- List findings briefly, then apply the single smallest useful fix.
- Re-test the affected behavior.

## What not to do

- Do not refactor broadly or add new features.
- Do not add backend/auth/API.
- Do not change scope.

## Done when

- The review is done and one smallest fix (or "no fix needed") is recorded.
- App still passes add/update/delete + refresh persistence.

## Verification steps

- Re-run the specific test tied to the fix.
- Confirm no regressions in add/edit/delete/refresh.
- Design check: empty state, item card/list, controls, and mobile stacking still follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- Add an item, refresh, confirm it stays.
- Edit and delete an item, confirm totals update.
- Check phone width: text, buttons, and cards are not cut off.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If the review reveals a scope-breaking issue, stop and report rather than expanding scope.

## Status
Not started
