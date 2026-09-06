# Document List Spec

## Overview

Document list displays user's medical records in grid or list view with search, filters, and sorting.

## Layout

### Header Bar

```
┌──────────────────────────────────────────────────────────────────┐
│  My Documents (128)          [Grid] [List]   Sort: [Date ▾]    │
├──────────────────────────────────────────────────────────────────┤
│  [🔍 Search documents...]                                        │
│  [Lab Results] [Prescriptions] [Imaging] [Insurance] [All]     │
└──────────────────────────────────────────────────────────────────┘
```

### Search

- **Width:** Full width
- **Height:** 44px
- **Background:** `#111111`
- **Border:** 1px solid `#222222`
- **Border-radius:** 12px
- **Icon:** Search icon (20px) on left, 12px gap
- **Placeholder:** "Search documents..."
- **Debounce:** 300ms

### Category Filters

- **Type:** Horizontal scrollable chips
- **Chip height:** 32px
- **Chip padding:** 8px 16px
- **Chip border-radius:** 16px (pill)
- **Default chip:** bg `#1A1A1A`, text `#666666`, border `#222222`
- **Active chip:** bg `rgba(0,212,170,0.1)`, text `#00D4AA`, border `rgba(0,212,170,0.3)`
- **"All" chip:** Always first, always present

### View Toggle

- **Group:** Two icon buttons (grid/list)
- **Active:** bg `#222222`, text `#00D4AA`
- **Inactive:** bg transparent, text `#666666`
- **Border-radius:** 8px

### Sort Dropdown

- **Trigger:** Text button with sort icon
- **Options:** Date (newest), Date (oldest), Name (A-Z), Name (Z-A), Size
- **Dropdown:** Same styling as select component

---

## Grid View

### Layout

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│  [Thumb]    │  │  [Thumb]    │  │  [Thumb]    │
│  Title      │  │  Title      │  │  Title      │
│  Badge  📅  │  │  Badge  📅  │  │  Badge  📅  │
│  [···]      │  │  [···]      │  │  [···]      │
└─────────────┘  └─────────────┘  └─────────────┘
```

### Grid Specs

- **Columns:** 3 (desktop), 2 (tablet), 1 (mobile)
- **Gap:** 16px
- **Card width:** 100% of column
- **Thumbnail height:** 120px
- **Content padding:** 16px
- **Border-radius:** 16px

### Document Card (Grid)

| Element | Spec |
|---------|------|
| Thumbnail | 120px height, `object-fit: cover`, bg `#111111`, border-radius top corners 16px |
| PDF icon | If no thumbnail: centered 48px PDF icon, bg `rgba(74,144,226,0.1)` |
| Title | `body-lg`, 600 weight, `#FFFFFF`, truncate with ellipsis, max 2 lines |
| Category badge | `label-md`, colored background (see card.md) |
| Date | `body-sm`, `#666666`, format "Jan 15, 2025" |
| Size | `body-sm`, `#666666`, format "2.4 MB" |
| Actions | Ghost icon button (three dots), opens context menu |

### Card States

| State | Change |
|-------|--------|
| Default | Base card |
| Hover | Border `#333333`, slight lift |
| Selected | Teal border, checkbox visible top-left |
| Dragging | Opacity 0.5, scale 0.95 |

---

## List View

### Layout

```
┌──────────────────────────────────────────────────────────────────┐
│  ☐  📄 Lab Results - Jan 2025    Lab Results   2.4MB   Jan 15  │
├──────────────────────────────────────────────────────────────────┤
│  ☐  💊 Prescription              Prescription  1.1MB   Jan 12  │
├──────────────────────────────────────────────────────────────────┤
│  ☐  🖼️ Chest X-Ray               Imaging       8.7MB   Jan 10  │
└──────────────────────────────────────────────────────────────────┘
```

### Row Specs

- **Height:** 56px
- **Padding:** 0 16px
- **Border-bottom:** 1px solid `#1A1A1A`
- **Background:** transparent

### Row Elements

| Element | Width | Spec |
|---------|-------|------|
| Checkbox | 40px | Custom checkbox, 20x20px |
| Icon | 40px | Document type icon (PDF, image, etc.), 24px |
| Title | flex-1 | `body-lg`, 500 weight, `#FFFFFF`, truncate |
| Category | 140px | Badge component |
| Size | 80px | `body-sm`, `#666666` |
| Date | 100px | `body-sm`, `#666666` |
| Actions | 40px | Three-dot menu icon |

### Row States

| State | Change |
|-------|--------|
| Default | As above |
| Hover | Background `rgba(255,255,255,0.03)` |
| Selected | Background `rgba(0,212,170,0.05)`, checkbox checked |
| Active/Pressed | Background `rgba(0,212,170,0.08)` |

---

## Empty State

### Layout

```
┌──────────────────────────────────────────┐
│                                          │
│         📁 (large icon, 64px)            │
│                                          │
│    No documents yet                      │  heading-md, #FFFFFF
│                                          │
│    Upload your first medical record      │  body-lg, #A0A0A0
│    to get started with Heldy.            │
│                                          │
│         [Upload Document]                │  Primary button
│                                          │
└──────────────────────────────────────────┘
```

### Specs

- Background: `#0A0A0A` (same as page)
- Icon: 64px, `#333333`
- Max-width: 400px, centered
- Padding: 64px 24px

## Loading State

- Skeleton cards (grid) or skeleton rows (list)
- Shimmer animation: 1.5s loop, `linear-gradient` sweep
- 6 skeleton items (grid) or 8 skeleton rows (list)
- Same dimensions as real items

## Bulk Actions

When one or more documents selected:
- Header bar changes to show: "X selected" + "Select All" + "Delete" + "Share" + "Cancel"
- Primary CTA becomes teal
- Delete shows confirmation dialog

## Accessibility

- `role="grid"` on grid view, `role="list"` on list view
- Each document: `role="gridcell"` or `role="listitem"`
- Keyboard: Arrow keys navigate, Enter opens, Space selects
- Bulk selection: `aria-selected` attribute
- Empty state: `role="status"`, announced to screen reader
- Loading: `aria-busy="true"` on container
