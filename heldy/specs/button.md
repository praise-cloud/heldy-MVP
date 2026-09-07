# Button Component Spec

## Overview

Buttons trigger actions. Heldy uses 5 button variants: primary, secondary, outline, ghost, and danger. The primary CTA uses a teal-to-blue gradient.

## Variants

### Primary (Gradient CTA)

- **Background:** `linear-gradient(135deg, #00D4AA, #4A90E2)`
- **Text:** `#0A0A0A` (dark on light gradient)
- **Font:** 600 weight, 14px, `letter-spacing: 0.01em`
- **Padding:** 12px 24px
- **Border-radius:** 12px (`radius-md`)
- **Shadow:** None by default

| State | Change |
|-------|--------|
| Default | Gradient as above |
| Hover | `box-shadow: 0 0 20px rgba(0,212,170,0.25)`, `transform: translateY(-1px)` |
| Active/Pressed | `transform: scale(0.97)`, shadow removed |
| Focus | 2px solid `#00D4AA` outline, 2px offset |
| Disabled | Opacity 0.4, cursor not-allowed, no hover effect |
| Loading | Spinner icon replaces text, button width preserved |

### Secondary

- **Background:** `#222222` (bg-elevated)
- **Text:** `#FFFFFF`
- **Border:** 1px solid `#333333`
- **Font:** 500 weight, 14px
- **Padding:** 12px 24px
- **Border-radius:** 12px

| State | Change |
|-------|--------|
| Default | As above |
| Hover | Background `#2A2A2A`, border `#444444` |
| Active | `transform: scale(0.97)` |
| Focus | 2px solid `#00D4AA` outline |
| Disabled | Opacity 0.4, cursor not-allowed |

### Outline

- **Background:** transparent
- **Text:** `#A0A0A0`
- **Border:** 1px solid `#333333`
- **Font:** 500 weight, 14px
- **Padding:** 12px 24px
- **Border-radius:** 12px

| State | Change |
|-------|--------|
| Default | As above |
| Hover | Text `#00D4AA`, border `#00D4AA`, bg `rgba(0,212,170,0.05)` |
| Active | `transform: scale(0.97)` |
| Focus | 2px solid `#00D4AA` outline |
| Disabled | Opacity 0.4, cursor not-allowed |

### Ghost

- **Background:** transparent
- **Text:** `#666666`
- **Border:** none
- **Font:** 500 weight, 14px
- **Padding:** 8px 16px
- **Border-radius:** 8px

| State | Change |
|-------|--------|
| Default | As above |
| Hover | Text `#FFFFFF`, bg `rgba(255,255,255,0.05)` |
| Active | `transform: scale(0.97)` |
| Focus | 2px solid `#00D4AA` outline |
| Disabled | Opacity 0.4, cursor not-allowed |

### Danger

- **Background:** `#EF4444`
- **Text:** `#FFFFFF`
- **Font:** 600 weight, 14px
- **Padding:** 12px 24px
- **Border-radius:** 12px

| State | Change |
|-------|--------|
| Default | As above |
| Hover | Background `#DC2626`, `box-shadow: 0 0 20px rgba(239,68,68,0.25)` |
| Active | `transform: scale(0.97)` |
| Focus | 2px solid `#EF4444` outline |
| Disabled | Opacity 0.4, cursor not-allowed |

## Sizes

| Size | Padding | Font Size | Height | Icon Size |
|------|---------|-----------|--------|-----------|
| `sm` | 8px 16px | 12px | 32px | 16px |
| `md` | 12px 24px | 14px | 40px | 20px |
| `lg` | 16px 32px | 16px | 48px | 24px |
| `icon` | 12px | — | 40px | 20px |
| `icon-lg` | 16px | — | 48px | 24px |

## Icon Placement

- **Left icon:** 8px gap before text
- **Right icon:** 8px gap after text
- **Icon only:** Centered, use `icon` or `icon-lg` size
- Icons inherit button text color

## Accessibility

- All buttons use `<button>` element (not `<div>`)
- `aria-label` on icon-only buttons
- Loading state: `aria-busy="true"`, `aria-label="Loading..."`
- Disabled: `aria-disabled="true"` (don't remove from tab order)
- Focus visible for keyboard users
- Minimum touch target: 44x44px on mobile

## Tailwind Classes (Web)

```tsx
// Primary
<button className="px-6 py-3 bg-gradient-to-r from-[#00D4AA] to-[#4A90E2] text-[#0A0A0A] font-semibold text-sm rounded-xl hover:shadow-[0_0_20px_rgba(0,212,170,0.25)] hover:-translate-y-0.5 active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-[#00D4AA] focus:ring-offset-2 focus:ring-offset-[#0A0A0A] disabled:opacity-40 disabled:pointer-events-none transition-all duration-200">

// Secondary
<button className="px-6 py-3 bg-[#222222] text-white border border-[#333333] font-medium text-sm rounded-xl hover:bg-[#2A2A2A] hover:border-[#444444] active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-[#00D4AA] focus:ring-offset-2 focus:ring-offset-[#0A0A0A] disabled:opacity-40 disabled:pointer-events-none transition-all duration-200">
```

## Flutter Implementation Notes

```dart
// Primary
ElevatedButton(
  style: ElevatedButton.styleFrom(
    backgroundColor: Colors.transparent,
    foregroundColor: Color(0xFF0A0A0A),
    padding: EdgeInsets.symmetric(horizontal: 24, vertical: 12),
    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
    elevation: 0,
  ),
  onPressed: () {},
  child: Text('Button'),
)
// Apply gradient via BoxDecoration on a Container wrapper
```
