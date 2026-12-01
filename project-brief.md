# Project Brief

## Project Identity

- Working name: apu-event-guide (folder name is a placeholder; product is a personal monthly spending tracker)
- Owner/builder: Leoneal Wong
- One-line identity: A simple personal spending tracker that shows this month's total and where the money went.

## One-Sentence Concept

A small browser tool where I log each purchase with an amount, a category, and what it was for, and it shows me this month's total spending and the breakdown by category.

## Target User

Just me — one person tracking my own money.

## User Goal

Open the tool and immediately understand:
- how much I spent this month in total;
- how much went to each category (food, transport, etc.);
- what each entry was for.

## Build Shape

Browser-local tool.

## Shape Confirmation

Confirmed by learner: "Yes, browser-local tool". Clue: the main action is logging spending items that must remain after refresh in the same browser, not just reading a fixed page.

## Version-One Success

Log a spending item and see this month's total plus a category breakdown. That is "done enough" for v1.

## Now / Later / Never

### Now

- Add one spending entry: amount, category, short note/description, date.
- List this month's entries.
- Show this month's total spend.
- Show category breakdown (how much per category this month).
- Save to browser `localStorage`; survives refresh.
- Empty state when there are no entries.

### Later

- ~~Edit and delete an entry.~~ (done in v1)
- A simple category chart. (chosen as next enhancement)
- Month switching / past months.
- Budgets or goals.

### Never (for v1)

- No login or accounts.
- No real bank connection or live API.
- No online database or backend server.
- No multi-user sharing — it is only for one person (me).

## Assumptions

- I type spending in manually; nothing connects to a bank or app.
- One browser, one device for v1.
- Categories come from a small fixed list (e.g. Food, Transport, Bills, Shopping, Fun, Other) unless design says otherwise.
- Currency formatting is simple and consistent.

## Proof Target

A working localhost app plus a deployed URL on GitHub + Vercel showing: add an entry, see this month's total and category breakdown, refresh and the entry is still there.

## Trainer / Learner Notes

- Learner was unsure about the "must not become" question; confirmed only "no sharing/multi-user" explicitly. Other guardrails (no login, no backend, no multiple data types) are applied automatically per KDBM Lite browser-local tool guardrails and recorded under Never.
- Folder name `apu-event-guide` does not match the product; keep for now or rename later.
