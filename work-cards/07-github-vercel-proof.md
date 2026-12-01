# Work Card 07 — GitHub and Vercel Proof

## Goal

Ship the working tool to GitHub and deploy on Vercel (or record trainer-accepted fallback proof).

## Inputs

- `prompts/08-github-vercel-proof.md`
- `design.md`, `build-blueprint.md`

## Files likely touched

- Deployment config only if needed (e.g. Vercel build settings). No feature code.

## Instructions for the coding agent

- Run `npm run build` and confirm it succeeds.
- Initialize Git, commit, and push to a GitHub repo.
- Import the repo to Vercel; deploy; confirm the live URL loads the app.
- On the live URL: add an item, refresh, confirm persistence; edit and delete; check mobile.
- If deployment is blocked, record fallback proof per `prompts/08-github-vercel-proof.md` (screenshots/local build) and note it.

## What not to do

- Do not add analytics, env secrets, or backend functions.
- Do not commit secrets or `.env` files.
- Do not exceed browser-local scope.

## Done when

- `npm run build` succeeds.
- Repo is on GitHub and site is live on Vercel (or fallback proof recorded).
- Live URL demonstrates add + refresh persistence.

## Verification steps

- `npm run build` passes locally.
- Live URL loads without error.
- Add + refresh + edit + delete work on the live site.
- Design check: live site keeps calm styling and mobile stacking per `design.md`; no fake data or copied brand.

## Localhost test before continuing

After this card, the learner should test:

- The Vercel URL opens and shows the app.
- Add an item on the live site and refresh — it remains.
- Edit and delete work on the live site.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If deploy fails and cannot be fixed quickly, record fallback proof and report to the trainer.

## Status
Not started
