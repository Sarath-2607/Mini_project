# DESIGN.md - Design Constitution for Mini Project

## Product Identity
1. **Who uses it:** Clinical triage assistants, optometry students, and ophthalmic screeners evaluating anterior segment photographs.
2. **What the tone is:** Dense, calm, clinical precision with empirical authority and unambiguous diagnostic hierarchy.
3. **One visual idea that belongs only to this product:** Interactive anterior segment analyzer pairing the uploaded ocular capture with multi-axis LOCS III lens opacity mapping, density isolines, and anatomical zone grading.

---

## Approved Typography
Loaded via Google Fonts:
- **Display / Headings:** `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
- **Body Prose:** `'Public Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
- **Monospace / Tabular Telemetry:** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace`

Type Scale:
- `12px` (leading: 16px) - Metadata, unit labels, anatomical indices
- `14px` (leading: 20px) - Interface controls, table rows, button labels
- `16px` (leading: 24px) - Body text, diagnostic narrative, clinical notes
- `20px` (leading: 28px) - Section headers, card titles
- `28px` (leading: 34px) - Diagnostic verdict, secondary highlights
- `36px` (leading: 42px) - Primary application headline, key metric values

---

## Color Palette (CSS Variables)
- Neutral Canvas: `#f8fafc` (`--color-canvas`)
- Structural Surfaces: `#ffffff` (`--color-surface`)
- Subtle Fill / Secondary: `#f1f5f9` (`--color-subtle`)
- Border Hairline: `#e2e8f0` (`--color-border`)
- Border Strong: `#cbd5e1` (`--color-border-strong`)
- Text Primary: `#0f172a` (`--color-text-primary`)
- Text Secondary: `#475569` (`--color-text-secondary`)
- Text Muted: `#64748b` (`--color-text-muted`)
- Primary Action / Ophthalmic Blue: `#0284c7` (`--color-primary`)
- Primary Hover / Dark: `#0369a1` (`--color-primary-dark`)
- Accent / Clinical Teal: `#0f766e` (`--color-accent`)
- Verdict Positive (Cataract Detected): `#b91c1c` (`--color-verdict-cataract`)
- Verdict Positive Background: `#fef2f2` (`--color-verdict-cataract-bg`)
- Verdict Positive Border: `#fecaca` (`--color-verdict-cataract-border`)
- Verdict Negative (Not Cataract): `#047857` (`--color-verdict-clear`)
- Verdict Negative Background: `#ecfdf5` (`--color-verdict-clear-bg`)
- Verdict Negative Border: `#a7f3d0` (`--color-verdict-clear-border`)
- Warning / Borderline: `#b45309` (`--color-warning`)
- Warning Background: `#fffbeb` (`--color-warning-bg`)

---

## Spacing Scale
- `4px` (`gap-1`, `p-1`)
- `8px` (`gap-2`, `p-2`)
- `12px` (`gap-3`, `p-3`)
- `16px` (`gap-4`, `p-4`)
- `24px` (`gap-6`, `p-6`)
- `32px` (`gap-8`, `p-8`)
- `48px` (`gap-12`, `p-12`)
- `64px` (`gap-16`, `p-16`)

---

## Radius Scale
- `4px` (`rounded-sm`) - Sub-elements, tags, table tags
- `8px` (`rounded-md` / `rounded-lg`) - Buttons, inputs, interactive controls
- `12px` (`rounded-xl`) - Diagnostic cards, viewport wrappers, main report panels

---

## Elevation / Shadows
- Flat hairline border: `1px solid var(--color-border)`
- Elevation 1 (Card hover / active control): `0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)`
- No heavy blurred drop shadows, no glassmorphism, no gradient borders.
