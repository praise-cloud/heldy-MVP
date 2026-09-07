# Document Detail Spec

## Overview

Document detail shows full document preview with metadata, actions, and share history. Two-panel layout on desktop, stacked on mobile.

## Layout

### Desktop (Two-Panel)

```
┌──────────────────────────────────────────────────────────────┐
│  [← Back]   Document Title              [Share] [Download]  │
├──────────────────────────────────┬───────────────────────────┤
│                                  │  Details                  │
│                                  │                           │
│     [PDF Viewer / Image]         │  Name: Lab Results...     │
│                                  │  Date: Jan 15, 2025       │
│     Full document preview        │  Size: 2.4 MB             │
│     (scrollable, zoomable)       │  Type: PDF                │
│                                  │  Category: [Lab Results]  │
│                                  │                           │
│                                  │  Tags                     │
│                                  │  [blood work] [annual]    │
│                                  │                           │
│                                  │  ──────────────           │
│                                  │                           │
│                                  │  Share History            │
│                                  │  🔗 Dr. Adebayo (expires  │
│                                  │     in 3 days)            │
│                                  │  🔗 Lab (expired)         │
│                                  │                           │
│                                  │  ──────────────           │
│                                  │                           │
│                                  │  [Delete Document]        │
│                                  │  (danger, text-only)      │
└──────────────────────────────────┴───────────────────────────┘
```

### Mobile (Stacked)

```
┌──────────────────────────────┐
│  [←]   Document Title  [⋯]  │
├──────────────────────────────┤
│                              │
│   [PDF Viewer / Image]       │
│   (full width, scrollable)   │
│                              │
├──────────────────────────────┤
│  Details                     │
│  Name / Date / Size / Type   │
│  Category badge              │
│  Tags                        │
├──────────────────────────────┤
│  Actions                     │
│  [Share] [Download] [Delete] │
├──────────────────────────────┤
│  Share History               │
│  [List of shares]            │
└──────────────────────────────┘
```

## Header

- **Height:** 56px
- **Background:** `#0A0A0A`
- **Back button:** Ghost icon, 24px chevron-left
- **Title:** `heading-sm`, 600 weight, truncate
- **Actions:** Share (outline), Download (primary), More menu (ghost)
- **Border-bottom:** 1px solid `#1A1A1A`

## Document Preview

### PDF Viewer

- **Background:** `#111111`
- **Toolbar:** Zoom in/out, page navigation, fullscreen
- **Min-height:** 400px (desktop), 300px (mobile)
- **Scroll:** Vertical, with momentum on mobile
- **Zoom:** Pinch on mobile, Ctrl+scroll on desktop

### Image Viewer

- **Background:** `#111111`
- **Object-fit:** Contain
- **Min-height:** 300px
- **Pinch to zoom** on mobile

### Unsupported Format

- **Background:** `#111111`
- **Center:** File type icon (48px) + filename + "Preview not available"
- **Button:** "Download to view" (outline)

## Metadata Panel

### Details Section

| Field | Format | Editable |
|-------|--------|----------|
| Name | Full filename with extension | Yes (inline edit) |
| Date uploaded | "Jan 15, 2025" | No |
| File size | "2.4 MB" | No |
| File type | "PDF" | No |
| Category | Badge component | Yes (dropdown) |

### Tags

- **Display:** Horizontal chips
- **Chip:** bg `#1A1A1A`, text `#A0A0A0`, border `#222222`, border-radius 8px, padding 4px 10px
- **Add tag:** "+" chip, dashed border, opens inline input
- **Remove tag:** "×" icon on hover/focus

### Share History

- **List item:** Icon + recipient name + expiry status
- **Active share:** Green dot + "Expires in X days"
- **Expired share:** Gray dot + "Expired" + "Revoke" link
- **Revoke:** Confirmation dialog

## Action Bar (Mobile)

- **Position:** Below preview, full width
- **Buttons:** 3 equal-width buttons in a row
- **Share:** Outline button with share icon
- **Download:** Primary button with download icon
- **Delete:** Ghost button, red text with trash icon

## States

| State | Change |
|-------|--------|
| Default | Preview + metadata visible |
| Loading | Skeleton preview area, metadata skeleton |
| Error | Error message with retry button |
| Uploading | Progress bar at top of page |
| Deleted | Redirect to document list with toast "Document deleted" |

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Esc` | Back to document list |
| `D` | Download |
| `S` | Open share modal |
| `+` / `-` | Zoom in/out |
| `0` | Reset zoom |
| `F` | Fullscreen preview |

## Accessibility

- `aria-label="Document: [filename]"` on page
- Preview: `role="img"` with `aria-label` describing document
- Metadata: Definition list (`<dl>`) with `<dt>`/`<dd>` pairs
- Share history: `role="list"` with `role="listitem"`
- Keyboard shortcuts: documented in help modal, `aria-keyshortcuts`
- Focus management: Back button receives focus on page load
