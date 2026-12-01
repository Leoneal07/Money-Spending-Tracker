# Architecture

## Build Shape

Browser-local tool. The main value is logging spending items that persist after refresh in the same browser.

## Stack Decision

- Build tool: Vite
- UI: React
- Styling: plain CSS (no Tailwind this session)
- Persistence: browser `localStorage` only
- No backend, auth, database, payment, or live API (learner confirmed default stack: "whatever is the best").

## Structure Overview

Single-page app with two regions:

1. **Add / edit form** — amount, category, note, date.
2. **This month view** — total spend, category breakdown, and the list of this month's entries.

All logic runs client-side. Data loads from `localStorage` on start and is written back on every add, edit, or delete.

## Component Map

- `App` — owns the entries state, loads/saves `localStorage`, filters to the current month, handles add/edit/delete.
- `SpendingForm` — controlled inputs for amount, category, note, date; submits new entry or edits an existing one.
- `MonthSummary` — shows this month's total and category breakdown.
- `EntryList` / `EntryRow` — lists this month's entries with Edit and Delete actions.
- `EmptyState` — shown when there are no entries this month.
- Small helpers: currency formatting, category list, month filtering.

## Data / State Model

One data type: a spending entry.

```
SpendingEntry {
  id: string        // unique id (crypto.randomUUID or timestamp fallback)
  amount: number    // positive number, stored in base currency units
  category: string  // from fixed list: Food, Transport, Bills, Shopping, Fun, Other
  note: string      // short "what it was for"
  date: string      // ISO date string YYYY-MM-DD
}
```

State in `App`:
- `entries: SpendingEntry[]` — all entries, persisted.
- `editingId: string | null` — which entry is being edited, if any.

Derived (not stored):
- `monthEntries` — entries whose `date` is in the current month.
- `total` — sum of `monthEntries` amounts.
- `byCategory` — sum of amounts grouped by category.

## Storage Logic

- `localStorage` key: `spending-entries-v1`
- Value: `JSON.stringify(SpendingEntry[])`
- Load on mount with safe JSON parse and fallback to `[]` on error.
- Save after every add/edit/delete (single write function).
- No other keys.

## User Flow

1. Open app → entries load from `localStorage`.
2. Empty state shows if this month has no entries.
3. Add: fill amount, category, note, date → submit → entry appears, total and breakdown update, saved.
4. Edit: click Edit on a row → form fills with that entry → save → row updates, saved.
5. Delete: click Delete on a row → row removed, totals update, saved.
6. Refresh → same entries remain (same browser).

## File Expectations

- `index.html`
- `src/main.jsx`
- `src/App.jsx`
- `src/components/SpendingForm.jsx`
- `src/components/MonthSummary.jsx`
- `src/components/EntryList.jsx`
- `src/components/EmptyState.jsx`
- `src/lib/storage.js` (load/save)
- `src/lib/format.js` (currency, month helpers)
- `src/lib/categories.js`
- `src/styles.css`

## Constraints

- One data type only (spending entry).
- 4 fields per entry (amount, category, note, date).
- Add, edit, delete all required.
- `localStorage` only, single key.
- Working empty state and mobile layout.
- Category values come from a fixed list.

## Technical Non-Goals

- No login/auth, payments, database, backend, or live API.
- No bank/app sync or uploads (CSV/import) in v1.
- No multiple data tables (e.g. separate budgets/income table).
- No multi-user sync or sharing.
- No month switching / historical reports in v1 (current month only).
- No charts in v1 unless added later.

## Verification Notes

- `node -v`, `npm -v` (via `npm.cmd`), `git --version` passed at Setup Gate.
- Refresh-persistence test: add an entry, refresh, confirm it is still listed and totals unchanged.
- Empty-state test: clear `localStorage` (or first run) shows empty state, not a broken total.
- Delete test: removing the last entry returns to empty state.
- Edit test: editing amount updates total and category breakdown.
- Mobile check: form and list usable on a narrow viewport.
