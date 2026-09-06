# Design QA Report — Heldy Web (Phase 1)

- **Target:** `heldy-web` (Next.js + Tailwind v4 + shadcn-style ui on `@base-ui/react`)
- **Source of truth:** `heldy/DESIGN.md` + `heldy/specs/*.md`
- **Verdict:** FAIL ❌ — implement polish items below, then re-QA. No Critical issues.
- **Confidence:** verified (all findings read from source + spec, not the summary)

---

## Passing checklist ✅

- **Tokens:** colors (`--color-*`), radii (`--radius-sm..xl` = 8/12/16/24), shadows (`--shadow-card`, `card-hover`, `glow-teal/blue/error`), gradients (`gradient-cta`, `premium`, `emergency`) all wired correctly in `src/app/globals.css` and resolve via Tailwind v4 utilities (`bg-bg-card`, `shadow-card`, `bg-gradient-cta`, etc.).
- **Dark-only:** enforced — `html` carries `dark` class unconditionally; `:root` + `.dark` in sync. No light-mode drift.
- **Layout dims:** sidebar 280px, desktop header 64px, bottom nav 72px (`app-shell.tsx`) — matches `navigation.md`.
- **States:** skeleton / empty / error+retry present on documents, categories, profile, detail; mutation spinners (LoaderCircle) everywhere.
- **A11y basics:** global 2px teal focus ring + `prefers-reduced-motion` (globals.css); skip-link; `aria-current`/`aria-pressed` on nav + toggles + chips; `aria-label` on icon-only buttons; dialog descriptions present; focus management via base-ui dialog primitive.
- **Stat cards:** gradient text confined to metric numbers — explicitly allowed by `card.md` line 114 ("Gradient text acceptable here for metric emphasis only").
- **SOS button:** 56px, gradient-emergency, glow-error, `min-12` touch target — matches `navigation.md`.
- **Category tones** (colorized badges) and **document card** (120px thumbnail, `bg-raised` `#111`, blue 10% tint, 2px lift hover + shadow-card-hover) match `card.md`/`document-list.md`.

---

## Findings

### MEDIUM

**M1 — Input/Select/Textarea defaults off-spec (height, radius, bg)**
- Files: `src/components/ui/input.tsx` (h-8, rounded-lg, `bg-transparent dark:bg-input/30`), `ui/select.tsx` (trigger h-8, same), `ui/textarea.tsx` (same pattern); call sites compensate partially: `login/page.tsx` uses **base** Input (32px!), `documents/page.tsx`, `categories/page.tsx`, `document-upload-dialog.tsx` use `h-11 rounded-xl` (44px / 24px radius), `signup/page.tsx` uses `h-12` (48px).
- Spec says (`input.md`): height 48px default, background `#111111` (bg-raised), radius 12px (`radius-md`), padding 14px 16px, focus teal border + 3px soft ring.
- Problem: three different heights across the app (32/44/48), radius 16–24px instead of 12px, inputs never get `bg-raised`. Login page renders the worst case (32px, transparent). Also violates 44px min touch target (DESIGN.md line 278).
- Fix: set base input/select/textarea to `h-11 md:h-12 rounded-md bg-bg-raised border-border` (keep `focus-visible:ring-3 ring-ring/50`), then remove per-call `h-11 rounded-xl` overrides (or keep a documented `sm` variant only).

**M2 — Card radius exceeds DESIGN.md rule (24px vs "never exceed 16px")**
- Files: `document-card.tsx` (rounded-2xl), `categories/page.tsx` cards, `profile/page.tsx` sections, `dashboard` stat/preview panels, `document-detail-client.tsx` panels, `DialogContent` (rounded-xl → resolves to 24px via theme).
- Spec says: `DESIGN.md` line 163 — "Never exceed 16px for cards… cap at `rounded-lg` (16px)"; `card.md` radius 16px; `modal.md` radius 16px.
- Problem: implementation renders cards/modals at 24px (`rounded-2xl`/`rounded-xl` both resolve to `--radius-xl` = 1.5rem in this theme). Consistent across the app but contradicts the cap. Note: DESIGN.md line 160 lists radius-xl = 24px "large cards" — scale and rule conflict. Needs a leader decision.
- Fix: (a) keep 24px and amend DESIGN.md rule (dropping the "never exceed 16px" line), or (b) switch cards/dialogs to `rounded-lg` (16px) — recommended, matches line 163 + card.md + modal.md.

**M3 — Modal scrim too weak and off-spec**
- File: `src/components/ui/dialog.tsx` line 34 — `bg-black/10 supports-backdrop-filter:backdrop-blur-xs`.
- Spec says: `modal.md` line 162 — `bg-black/60 backdrop-blur-sm`; DESIGN.md line 81 — `glass-blur-strong: blur(40px)` on modal overlays.
- Problem: 10% black scrim over dark bg is barely visible; background remains readable/interactable-looking. Accessibility of focus isolation is still handled by base-ui, but visual modal hierarchy is weak.
- Fix: `bg-black/60 backdrop-blur-md` (keep base-ui `data-open` animations).

**M4 — Default Button size violates spec + touch target**
- File: `src/components/ui/button.tsx` — `default: "h-8 gap-1.5 px-2.5"`, sizes top out at `lg: h-9`; `rounded-lg` base.
- Spec says: `button.md` — md padding 12px 24px, height 40px (size table), CTA/outline radius 12px; DESIGN.md minimum touch target 44px (line 278).
- Problem: default button renders 32px × ~10px padding — used unmodified in dialog footers (delete confirm, upload, profile edit), pagination, upload dropzone actions. Side-by-side with `h-11`/`h-12` CTAs on the same screens → inconsistent rhythm; 32px is under the 44px AA-adjacent target.
- Fix: base default size to `h-10 md:h-11 px-5` (48px only where CTA), radius `rounded-md` (12px); leave `sm`/`icon-sm` for dense rows but keep them ≥ 32px minimum and bump spec note.

**M5 — `text-tertiary #666666` fails WCAG AA on `bg-base`**
- Files: pervasive — `text-text-tertiary` in app-shell ("Soon", emails, footer), document metadata (`text-[#666666]`), dialog descriptions, placeholders, form hints, auth footer.
- Spec says: DESIGN.md line 41 defines `text-tertiary: #666666`; QA checkpoint requires WCAG 2.1 AA.
- Problem: `#666666` on `#0A0A0A` ≈ **3.45:1** — below 4.5:1 for normal text (most usages are 12px captions).
- Fix: token-level — bump `--color-text-tertiary` to `#7A7A7A` (≈4.6:1) in globals.css **and** DESIGN.md; or restrict tertiary to decorative/large-only. Single token change fixes everywhere.

### MINOR

- **m1 — Page titles use `text-2xl` (24px) instead of heading-lg 28px** — `DESIGN.md` line 101 (heading-lg 28px = page titles); used on dashboard/documents/categories/profile/detail. Fix: `text-[28px]` or a `heading-lg` utility.
- **m2 — CTA hover lacks spec lift + glow** — `button.tsx` cta uses `hover:opacity-90 shadow-glow-teal/60`; spec `button.md` line 124: `hover:shadow-[0_0_20px_rgba(0,212,170,0.25)] hover:-translate-y-0.5`. Fix: `hover:-translate-y-0.5 hover:shadow-glow-teal transition-all` (drop permanent glow).
- **m3 — Mobile header height 56px vs 64px** — `app-shell.tsx` line 185 `h-14`; `navigation.md` line 19 header 64px. Fix: `h-16`.
- **m4 — Bottom-nav SOS icon 28px vs 48px; radius 24px vs 16px** — `app-shell.tsx` line 315 (`size-14` container ok, icon `size-7`); `emergency.md` line 52 (icon 48px), `navigation.md` line 142 (radius 16px rounded-square). Fix: icon `size-12`, container `rounded-lg`.
- **m5 — Search input radius 24px vs 12px** — `app-shell.tsx` line 239 `rounded-xl`; `navigation.md` line 30 (radius 12, height 40 ✓ already). Fix: `rounded-md`.
- **m6 — Secondary touch targets < 44px** — view toggle `size-9` (36px) and category chips (≈34px) in `documents/page.tsx`; DESIGN.md 44px min. Fix: `size-10`+ / `px-4 py-2.5`. (Chip spec says 32px height — resolve at spec level.)

### INFO

- **Stale legacy tree** — `heldy/app/**` (not `heldy-web`) contains an older Next.js app with off-brand classes (`bg-dark-950`, `gradient-text`, `btn btn-outline`, emoji lock/🔗 icons in `(public)/shared/[token]`). Appears dead relative to `heldy-web`. Confirm and delete to avoid accidental styling inheritance/confusion.
- **Spec-internal conflict:** DESIGN.md radius table (line 160, 24px "large cards") vs rule (line 163, cap 16px) — needs a one-line resolution (paired with M2).

---

## Fix priority

1. M1 skeleton already reuses `rounded-2xl` skeletons — sweep to `rounded-lg` when M2 resolves.
2. Token changes first (M5 tertiary color, M2 radius rule decision) then component changes (M1/M4 buttons+inputs) then page-level cleanups (m1–m6).
3. Re-run `/critique` after implementation + verify contrast of `#666/#7A` start on preview.

Handoff: @leader → @frontend (heldy-web) with this report; re-QA after fixes.