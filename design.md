# Design Direction

## Design Inspiration URL

Fallback style (getdesign.md browsing was not used; learner was unsure where to go): **Calm productivity app**, leaning **calm + official**. Not a clone of any specific site or brand.

## What We Borrow

- Layout: Single calm column — form first, then this-month summary, then the entry list. Clear vertical rhythm.
- Spacing: Generous white space; sections separated by consistent gaps, not borders everywhere.
- Color mood: Muted, low-saturation neutrals with one restrained accent for the primary action and totals.
- Typography feel: Clean, legible sans-serif; strong hierarchy for the big total, quiet labels.
- Card/button style: Soft rounded cards with subtle borders; flat buttons, no 3D.
- Mobile feel: Same single column stacks naturally; nothing requires side-by-side reading.

## What We Do Not Copy

- Brand/logo: No real brand logos or wordmarks; no fake app icon.
- Content/copy: No copied marketing text from any inspiration site.
- Testimonials/stats: No testimonials; no invented "you saved X%" or benchmark stats.
- Photos/private identity: No stock photos presented as the user's real spending.
- Exact layout if it would look like a clone: Borrow the calm, tidy mood only; do not replicate a specific product's screens or brand identity.

## Visual Mood

Calm, tidy, trustworthy, focused, uncluttered.

## Layout Rules

Browser-local tool layout:

- **Header:** small title ("My Spending") + current month label. No hero image, no big marketing headline.
- **Input form placement:** first block under the header on desktop and phone. Fields: amount, category (select), note, date. One primary button ("Add expense", switches to "Save changes" when editing).
- **Summary block:** directly under the form. Large "This month total" number, then a simple category breakdown list (category name + amount, maybe a thin bar). Values are derived from real entries only.
- **Entry list:** under the summary. Each entry is a row/card: category chip, note, date, amount on the right, plus Edit and Delete actions.
- **Controls:** Edit = quiet secondary text/button; Delete = quiet secondary that turns clearly destructive (red text) — not a loud full-width button.
- **Empty state:** when this month has no entries, the summary shows total 0 and a friendly line like "No spending logged this month yet — add your first one above." No fake rows.
- **Refresh proof visibility:** entries are the real saved data; after refresh the same list and totals show, which is the visible persistence proof.
- **Mobile stacking rules:** form → summary → list, single column, full-width inputs and buttons; amount sits on its own line inside each entry card.

## Color / Contrast Rules

- Base: soft off-white / light neutral background; white cards with a subtle border.
- Text: dark near-black for primary text, muted gray for labels/secondary.
- Accent: one restrained, calm accent (e.g. muted teal or slate-blue) reserved for the primary action and the total figure.
- Destructive: a muted red for Delete, used sparingly.
- Avoid bright/harsh saturated colors, gradients, and 3D. Meet readable contrast for all text (labels and small text included).

## Typography Feel

Calm + official: clean sans-serif (system UI stack or similar), clear size hierarchy, no decorative or novelty fonts.

## Component Style

- Buttons: flat, rounded corners, generous padding; primary uses the single accent color; secondary is neutral/ghost.
- Cards: white surface, soft border, small radius, subtle (or no) shadow.
- Inputs: labeled fields, comfortable height, visible border, clear focus ring.
- Status chips / labels: small rounded category chips in muted tints; readable text.

## Mobile Rules

- Single column at phone width, read top to bottom: title → form → summary → list.
- Inputs and the primary button span full width.
- Entry cards keep the amount clearly visible; Edit/Delete remain easy tap targets (not tiny icons).
- No horizontal scrolling; long notes wrap.

## Accessibility Basics

- Readable contrast for all text, including labels and secondary text (do not rely on color alone for Delete vs Edit).
- Visible focus states on inputs and buttons.
- Every input has a visible label (not placeholder-only); category select has a label.
- Tap targets are comfortably sized (no tiny icon-only buttons).
- Amounts formatted consistently and readable; errors (e.g. invalid amount) are shown as plain text near the field.

## Anti-Slop Rules

- no fake logos
- no fake testimonials
- no fake stats unless clearly marked sample — here, show only real entries; never invent spending
- no "lorem ipsum" in final proof
- no random gradient blobs or AI decoration unless they match the direction (they do not — avoid them)
- no bright/harsh colors, no gradients, no 3D, no crowded screens (learner's explicit "avoid all three")
- one clear primary action (Add expense / Save changes)
- readable on phone width

## Design Verification Checklist

- [ ] The first screen matches the intended mood (calm, tidy, official).
- [ ] The layout supports the user goal: total + category breakdown + what each entry was for.
- [ ] Mobile width is readable and stacks form → summary → list.
- [ ] Nothing clones another brand.
- [ ] The build avoids fake claims and generic AI decoration.
- [ ] Empty state and refresh-persistence are visible and honest.
