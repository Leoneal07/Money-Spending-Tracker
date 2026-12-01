# Work Card 01 — Project Skeleton

## Goal

Create a runnable Vite + React app with the base file structure and an empty app shell (title "My Spending" + current month label). No spending features yet.

## Inputs

- `architecture.md` (stack, file expectations)
- `design.md` (header mood, calm layout)
- `build-blueprint.md` (File and Folder Expectations)

## Files likely touched

- `package.json`, `vite.config.js`, `index.html`
- `src/main.jsx`
- `src/App.jsx`
- `src/styles.css`
- `src/lib/format.js` (month label helper only)

## Instructions for the coding agent

- Scaffold Vite + React (JavaScript, not TypeScript) in the project root.
- Install only the default Vite/React dependencies. No CSS framework, no extras.
- Add `src/styles.css` with a minimal base reset and the calm neutral background from `design.md`.
- In `App.jsx`, render a header with the title "My Spending" and the current month (e.g. "December 2026") using a helper in `format.js`.
- Keep the body layout as a centered single column.

## What not to do

- No spending form, list, summary, or storage yet.
- No Tailwind, no UI libraries, no backend, no auth.
- Do not add charts or fake data.

## Done when

- `npm run dev` starts without errors.
- The page shows the header (title + current month) styled per `design.md` (calm, neutral).
- No console errors.

## Verification steps

- Run `npm run dev` and open the localhost URL.
- Confirm no build/runtime errors in terminal or browser console.
- Design check: header mood, spacing, font hierarchy, and neutral background follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- `npm run dev` starts and prints a localhost URL.
- Opening the URL shows "My Spending" and the current month.
- The page has no errors and looks calm/neutral (no bright colors).

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If Vite will not start within a few minutes, stop and ask the trainer for help (do not install random extra packages).

## Status
Not started
