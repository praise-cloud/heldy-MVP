# Modal Component Spec

## Overview

Modals overlay content for focused tasks. Heldy uses modals for uploads, sharing, confirmations, and quick views. Built on native `<dialog>` element (web) and `showModal` (Flutter).

## Base Modal

### Layout

```
┌──────────────────────────────────────────┐
│  Modal Title                     [X]     │  heading-md, 600 weight
├──────────────────────────────────────────┤
│                                          │
│  Modal content area                      │  body-lg, #A0A0A0
│                                          │
├──────────────────────────────────────────┤
│  [Cancel]              [Primary Action]  │  Ghost + Primary buttons
└──────────────────────────────────────────┘
```

### Dimensions

- **Width:** 480px (sm), 560px (md), 640px (lg), 800px (xl)
- **Max-height:** 85vh
- **Border-radius:** 16px
- **Padding:** 24px (body), 24px (footer)
- **Gap between header/body/footer:** 0 (dividers separate sections)

### Backdrop

- **Color:** `rgba(0,0,0,0.6)`
- **Backdrop-filter:** `blur(8px)`
- **Click to close:** Yes (unless destructive action in progress)

### Animation

| Phase | Property | Duration | Easing |
|-------|----------|----------|--------|
| Open | opacity 0→1, translateY 16px→0 | 300ms | ease-out-quart |
| Close | opacity 1→0, translateY 0→16px | 200ms | ease-out-quart |

### States

| State | Change |
|-------|--------|
| Default | Visible with backdrop |
| Loading | Content replaced with spinner, buttons disabled |
| Error | Error banner at top of content area |

## Upload Modal

### Layout

```
┌──────────────────────────────────────────┐
│  Upload Document                  [X]    │
├──────────────────────────────────────────┤
│                                          │
│  ┌────────────────────────────────────┐  │
│  │     📁                            │  │  Drop zone
│  │  Drop files here or               │  │  dashed border
│  │  [Browse Files]                   │  │  120px min-height
│  │                                    │  │
│  │  PDF, JPG, PNG up to 20MB         │  │
│  └────────────────────────────────────┘  │
│                                          │
│  Category: [Select category ▾]           │
│  Notes:    [Optional notes... ]          │
│                                          │
├──────────────────────────────────────────┤
│  [Cancel]              [Upload File]     │
└──────────────────────────────────────────┘
```

### Drop Zone States

| State | Appearance |
|-------|------------|
| Default | Dashed border `#333333`, bg transparent |
| Drag over | Solid border `#00D4AA`, bg `rgba(0,212,170,0.05)`, text teal |
| Uploading | Progress bar (teal gradient), percentage text |
| Success | Green checkmark, "Upload complete" text |
| Error | Red border, error message |

## Share Modal

### Layout

```
┌──────────────────────────────────────────┐
│  Share Document                   [X]    │
├──────────────────────────────────────────┤
│                                          │
│  Share link:                              │
│  ┌──────────────────────────┐ [Copy]     │  Read-only input
│  │ https://heldy.app/s/...  │            │
│  └──────────────────────────┘            │
│                                          │
│  Expires in: [7 days ▾]                  │  Select dropdown
│                                          │
│  ┌──────────────┐  ┌──────────────┐      │
│  │  [QR Code]   │  │  [Download]  │      │  QR code + download
│  │   128x128    │  │   QR Code    │      │
│  └──────────────┘  └──────────────┘      │
│                                          │
├──────────────────────────────────────────┤
│  [Cancel]              [Create Link]     │
└──────────────────────────────────────────┘
```

## Confirmation Dialog

### Layout

```
┌──────────────────────────────────────────┐
│  ⚠️  Delete Document                     │
├──────────────────────────────────────────┤
│                                          │
│  Are you sure you want to delete         │
│  "Lab Results - January 2025"?           │
│                                          │
│  This action cannot be undone.           │  #A0A0A0 text
│                                          │
├──────────────────────────────────────────┤
│  [Cancel]              [Delete]          │  Ghost + Danger button
└──────────────────────────────────────────┘
```

### Destructive Dialog Rules

- Delete button uses **danger** variant (red)
- No gradient, no animation beyond standard modal
- Title includes warning icon
- Second line explains irreversibility
- Keyboard: Enter confirms, Escape cancels

## Accessibility

- `role="dialog"` and `aria-modal="true"`
- `aria-labelledby` points to modal title
- Focus trapped inside modal
- First focusable element receives focus on open
- Escape closes modal
- Focus returns to trigger element on close
- Background content: `aria-hidden="true"` + `inert`
- Loading state: `aria-busy="true"`

## Mobile Adaptation

- Full-screen modal on mobile (no centered card)
- Slide up from bottom (like iOS sheet)
- Drag handle at top (40px wide, centered, rounded)
- Same content layout, stacked vertically

## Tailwind Classes (Web)

```tsx
// Backdrop
<div className="fixed inset-0 z-300 bg-black/60 backdrop-blur-sm" aria-hidden="true" />

// Modal
<dialog
  className="fixed z-400 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
    w-full max-w-lg bg-[#1A1A1A] border border-[#222222] rounded-2xl
    shadow-[0_8px_24px_rgba(0,0,0,0.5)] p-6
    data-[state=open]:animate-in data-[state=closed]:animate-out"
  aria-labelledby="modal-title"
  aria-modal="true"
>
```
