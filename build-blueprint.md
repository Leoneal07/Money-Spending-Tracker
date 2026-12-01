# Build Blueprint

## Source Files

- `project-brief.md` — identity, user, scope, version-one success
- `architecture.md` — stack, structure, data model, storage
- `design.md` — calm + official direction, layout, mobile, anti-slop rules
- `build-status.md` — current progress (source of truth for phase)

## Project Identity

- Working name: `apu-event-guide` (folder placeholder; product = personal monthly spending tracker)
- Owner/builder: Leoneal Wong
- One-line: A simple personal spending tracker showing this month's total and where the money went.

## Build Shape

Browser-local tool. One data type (spending entry) stored in browser `localStorage`, persisted across refresh in the same browser.

## Version-One Promise

Log a spending item (amount, category, note, date) and immediately see this month's total plus a category breakdown — and the entry stays after refresh. Edit and delete are included because the browser-local guardrails require them.

## Scope Lock

### Now

- Add one spending entry: amount, category (fixed list), note, date.
- Edit an existing entry.
- Delete an entry.
- Show this month's total spend.
- Show category breakdown for this month (category + amount).
- List this month's entries with what each was for.
- Persist to `localStorage` key `spending-entries-v1`; survives refresh.
- Empty state when this month has no entries.
- Responsive, readable mobile layout.

### Later

- Simple category chart.
- Month switching / past-month history.
- Budgets or goals.

### Never (v1)

- No login/auth, payments, database, backend, or live API.
- No bank/app sync, CSV import, or uploads.
- No multiple data tables (e.g. separate income/budget table).
- No multi-user sync or sharing.
- No fake data, logos, testimonials, or invented stats.

## Architecture Summary

- Stack: Vite + React + plain CSS; `localStorage` only.
- Single-page app. `App` owns entries state, loads/saves storage, filters to current month.
- Components: `SpendingForm`, `MonthSummary`, `EntryList` (+ `EntryRow`), `EmptyState`.
- Helpers: `storage.js` (load/save), `format.js` (currency, month), `categories.js` (fixed list).
- Derived values (not stored): `monthEntries`, `total`, `byCategory`.

## Data / State / Storage Rules

Data type — `SpendingEntry`:

```
{
  id: string,        // crypto.randomUUID() with timestamp fallback
  amount: number,    // positive, stored as number
  category: string,  // one of: Food, Transport, Bills, Shopping, Fun, Other
  note: string,      // short "what it was for"
  date: string       // YYYY-MM-DD
}
```

State in `App`:
- `entries: SpendingEntry[]` — all entries (persisted).
- `editingId: string | null` — entry currently being edited.

Storage:
- Key: `spending-entries-v1`
- Value: `JSON.stringify(entries)`
- Load on mount with safe `JSON.parse` → fallback `[]` on error/missing.
- Single `save(entries)` function used after every add/edit/delete.
- No other keys. No server.

Rules:
- Validate amount is a positive number before saving; show a plain-text error near the field.
- Category must come from the fixed list.
- Date defaults to today; current month = entries whose `date` falls in the current calendar month.

## Design Direction Summary

Borrow (from fallback "Calm productivity app", calm + official):
- Calm single-column rhythm: form → summary → list.
- Generous whitespace, soft bordered white cards, flat buttons, muted neutrals with one restrained accent for the primary action and total, muted red for delete.
- Clean sans-serif hierarchy; big readable total; quiet labels.
- Mobile: same single column, full-width inputs/buttons, amount on its own line in entry cards.

Must not copy:
- No brand logos/wordmarks, no copied copy, no photos, no testimonials, no invented stats.
- Not a replica of any specific product's screens.
- No bright/harsh colors, no gradients, no 3D, no crowded screens (learner's explicit avoid list).

## Implementation Rules

- Follow `design.md` component style and color rules exactly.
- One primary action on screen: "Add expense" (or "Save changes" while editing).
- All displayed numbers come from real entries; never hardcode totals.
- Use the fixed category list; do not free-type categories.
- Keep components small and files as listed.
- Plain CSS in `src/styles.css`; no CSS framework.
- Accessible labels on all inputs; visible focus states; comfortable tap targets.

## File and Folder Expectations

```
index.html
package.json
vite.config.js
src/main.jsx
src/App.jsx
src/components/SpendingForm.jsx
src/components/MonthSummary.jsx
src/components/EntryList.jsx
src/components/EntryRow.jsx
src/components/EmptyState.jsx
src/lib/storage.js
src/lib/format.js
src/lib/categories.js
src/styles.css
```

## Work Card Plan

1. `work-cards/01-scaffold-vite-react.md` — create Vite + React app, base files, plain CSS reset, app shell title + month label. Verify dev server opens.
2. `work-cards/02-data-model-and-storage.md` — categories list, `storage.js`, `format.js`, `SpendingEntry` shape, load/save wired in `App`. Verify empty load and save round-trip in console.
3. `work-cards/03-add-entry-form.md` — `SpendingForm` (amount, category, note, date), validation, primary button; add entry to state + persist. Verify add shows in state after refresh.
4. `work-cards/04-month-list-and-empty-state.md` — `EntryList`/`EntryRow` + `EmptyState` for current month; styled per design. Verify list renders and empty state shows when none.
5. `work-cards/05-summary-total-and-breakdown.md` — `MonthSummary` total + category breakdown from real entries. Verify totals match added entries.
6. `work-cards/06-edit-entry.md` — edit flow: Edit fills form, "Save changes" updates entry + persists. Verify total updates.
7. `work-cards/07-delete-entry.md` — delete with quiet destructive affordance; persists; returns to empty state when last entry removed. Verify.
8. `work-cards/08-styling-mobile-a11y.md` — apply calm design styling, mobile stacking, focus states, labels, contrast. Verify at phone width.
9. `work-cards/09-build-check-deploy.md` — run production build, final refresh-persistence + empty-state proof, then GitHub + Vercel deploy (or fallback proof).

## Review Mirror

After build, run `prompts/07-review-mirror.md` and make the single smallest useful fix. Check:
- add / edit / delete all work;
- total and category breakdown match real entries;
- refresh keeps entries (same browser);
- empty state clean, not broken;
- mobile readable, single column;
- no fake data, no gradients/bright colors, no cloned brand.

## Proof Ladder

1. Localhost dev server runs without errors.
2. Add an entry → appears in list, total and breakdown update.
3. Refresh → entry still there (persistence proven).
4. Edit changes the amount → total updates.
5. Delete returns to empty state when list empties.
6. `npm run build` succeeds.
7. Deployed URL (GitHub + Vercel) shows the working tool, or trainer-accepted fallback proof.

## 60-Second Explanation Template

"I built a small personal spending tracker. I log each purchase with an amount, a category, a short note, and a date. It shows my total spending for this month and how much went to each category. Everything is saved in my own browser, so it's still there after I refresh — no accounts or server needed. I can also edit or delete a mistake."

## Guardrails for the Coding Agent

- Before editing, read `build-status.md`, `build-blueprint.md`, and the current work card.
- Implement only the current work card; do not jump ahead.
- Stop after the work card's verification steps.
- Update `build-status.md` after each work card.
- Do not add backend/auth/database/API — not allowed in this blueprint.
- Do not add secrets or keys to code.
- Do not invent claims, testimonials, logos, or real numbers.
- Apply browser-local tool guardrails: one data type, 3–5 fields, add + edit + delete, `localStorage`, refresh-persistence, empty-state and mobile checks.
- Keep the current-month-only scope; no month switching in v1.
- If a legacy file uses `Build Mode`, treat it as `Build Shape` without stopping.
