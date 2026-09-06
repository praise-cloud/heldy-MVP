# Card Component Spec

## Overview

Cards group related content. Heldy has 3 card variants: document card, stat card, and provider card. All use the dark glassmorphism aesthetic.

## Base Card

All cards share these properties:

- **Background:** `#1A1A1A` (bg-card)
- **Border:** 1px solid `rgba(34,34,34,0.5)`
- **Border-radius:** 16px (`radius-lg`)
- **Padding:** 24px (`space-6`)
- **Shadow:** `0 4px 12px rgba(0,0,0,0.4)`
- **Transition:** 200ms ease-out (hover states)

### States

| State | Change |
|-------|--------|
| Default | Base styles |
| Hover | `border-color: #333333`, `transform: translateY(-2px)`, `box-shadow: 0 8px 24px rgba(0,0,0,0.5)` |
| Active/Pressed | `transform: translateY(0)` |
| Selected | Border `#00D4AA`, subtle teal glow |

### Glassmorphism Variant

- **Background:** `rgba(26,26,26,0.3)`
- **Backdrop-filter:** `blur(20px)`
- **Border:** 1px solid `rgba(34,34,34,0.3)`
- Use for overlays, floating panels, hero sections

---

## Document Card

Displays a document with thumbnail, title, metadata, and actions.

### Layout

```
┌─────────────────────────────┐
│  [Thumbnail / PDF icon]     │  120px height, object-fit cover
├─────────────────────────────┤
│  Document Title             │  body-lg, 600 weight, #FFFFFF
│  Category Badge             │  label-md, colored bg
│  📅 Jan 15, 2025  📁 2.4MB  │  body-sm, #666666
│  [Share] [Download] [⋯]    │  Ghost buttons, 20px icons
└─────────────────────────────┘
```

### Dimensions

- Width: 100% of grid column (280–340px)
- Thumbnail height: 120px
- Content padding: 16px
- Border-radius: 16px

### Category Badge Colors

| Category | Background | Text |
|----------|------------|------|
| Lab Results | `rgba(74,144,226,0.15)` | `#4A90E2` |
| Prescription | `rgba(0,212,170,0.15)` | `#00D4AA` |
| Imaging | `rgba(139,92,246,0.15)` | `#8B5CF6` |
| Insurance | `rgba(241,196,15,0.15)` | `#F1C40F` |
| Other | `rgba(160,160,160,0.15)` | `#A0A0A0` |

### States

| State | Change |
|-------|--------|
| Default | Base card |
| Hover | Border brightens, slight lift |
| Selected | Checkbox appears top-left, teal border |
| Empty (no documents) | Dashed border, upload icon, "Drop files here" text |

---

## Stat Card

Displays a single metric with value and label.

### Layout

```
┌─────────────────────────────┐
│                             │
│         128                 │  display-sm, gradient text (#00D4AA → #4A90E2)
│      Documents              │  label-lg, #666666
│                             │
│  ↑ 12% from last month     │  body-sm, #10B981 (positive)
└─────────────────────────────┘
```

### Dimensions

- Width: Responsive (1/4 on desktop, 1/2 on tablet, full on mobile)
- Min-height: 120px
- Padding: 24px
- Text-align: center

### Gradient Text

```css
.stat-value {
  background: linear-gradient(135deg, #00D4AA, #4A90E2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

**Note:** Gradient text is acceptable here for metric emphasis only. Do not use gradient text elsewhere.

### States

| State | Change |
|-------|--------|
| Default | Glass card background |
| Hover | Subtle lift, glow |

---

## Provider Card

Displays a healthcare provider with photo, info, and connection status.

### Layout

```
┌─────────────────────────────┐
│  [Photo]  Dr. Adebayo      │  56px circle avatar + heading-md
│           Cardiologist      │  body-md, #A0A0A0
│           ⭐ 4.8 (124)      │  body-sm, #F1C40F star
│           📍 2.3 km away    │  body-sm, #666666
│                             │
│  [Connect]                  │  Primary button, full width
└─────────────────────────────┘
```

### Dimensions

- Width: 100% of grid column (300–360px)
- Padding: 20px
- Avatar: 56px circle

### Connection Status Badge

| Status | Badge |
|--------|-------|
| Not connected | Primary button "Connect" |
| Pending | Outline button "Pending" (disabled) |
| Connected | Green badge "Connected" |
| Declined | Ghost button "Reconnect" |

### States

| State | Change |
|-------|--------|
| Default | Base card |
| Hover | Border brightens, slight lift |
| Connected | Green left border accent (2px) |

---

## Accessibility

- Cards that are clickable: `<button>` or `<a>` wrapper with `role="link"` or `role="button"`
- Non-clickable cards: `<div>` with no interactive children disabled
- Category badges: `aria-label` describes the category
- Stat values: `aria-label="128 documents"` (full text, not just number)
- Provider cards: `aria-label="Dr. Adebayo, Cardiologist, 4.8 stars, 2.3 km away"`

## Flutter Notes

```dart
Card(
  color: Color(0xFF1A1A1A),
  shape: RoundedRectangleBorder(
    borderRadius: BorderRadius.circular(16),
    side: BorderSide(color: Color(0x33222222)),
  ),
  elevation: 4,
  child: Padding(
    padding: EdgeInsets.all(16),
    child: Column(/* ... */),
  ),
)
```
