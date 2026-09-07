# Navigation Component Spec

## Overview

Navigation adapts between web (sidebar + header) and mobile (bottom nav + header). Consistent teal accent for active states.

## Web Header

### Layout

```
┌──────────────────────────────────────────────────────────────────┐
│  [Heldy Logo]   [Search input...]        🔔 2  [Avatar ▾]     │
└──────────────────────────────────────────────────────────────────┘
```

### Dimensions

- Height: 64px
- Background: `#0A0A0A` (bg-base)
- Border-bottom: 1px solid `#1A1A1A`
- Logo: 32px height
- Padding: 0 24px

### Elements

| Element | Specs |
|---------|-------|
| Logo | 32px height, SVG, links to `/dashboard` |
| Search | max-width 400px, bg `#111111`, border-radius 12px, height 40px |
| Notification bell | 24px icon, badge count (red dot or number), links to `/notifications` |
| Avatar | 36px circle, user initials or photo, dropdown menu |

### States

| State | Change |
|-------|--------|
| Default | As above |
| Search focused | Border `#00D4AA`, width expands to 480px |
| Notification unread | Red badge with count, `aria-label="3 unread notifications"` |
| Avatar dropdown open | Dropdown menu appears below avatar |

## Web Sidebar

### Layout

```
┌────────────────┐
│                │
│  🏠 Dashboard  │  Active: teal bg, teal text
│  📁 Documents  │
│  👥 Providers  │
│  💬 Chat       │
│  ⚠️ Emergency  │
│                │
│  ────────────  │  Separator
│                │
│  ⚙️ Settings   │
│  👤 Profile    │
│                │
│  ────────────  │
│  [Avatar]      │
│  John Doe      │
│  john@email    │
│                │
└────────────────┘
```

### Dimensions

- Width: 280px (expanded), 72px (collapsed)
- Background: `#0A0A0A`
- Border-right: 1px solid `#1A1A1A`
- Item height: 48px
- Item padding: 12px 16px
- Icon size: 20px
- Gap between icon and text: 12px

### Navigation Items

| Item | Icon | Route |
|------|------|-------|
| Dashboard | `home` | `/dashboard` |
| Documents | `file-text` | `/documents` |
| Providers | `users` | `/providers` |
| Chat | `message-circle` | `/chat` |
| Emergency | `siren` | `/emergency` |
| Settings | `settings` | `/settings` |
| Profile | `user` | `/profile` |

### Item States

| State | Background | Text | Icon | Border |
|-------|------------|------|------|--------|
| Default | transparent | `#666666` | `#666666` | none |
| Hover | `rgba(255,255,255,0.05)` | `#A0A0A0` | `#A0A0A0` | none |
| Active | `rgba(0,212,170,0.1)` | `#00D4AA` | `#00D4AA` | Left 3px solid `#00D4AA` |
| Focus | — | — | — | 2px solid `#00D4AA` outline |

### Emergency Item

- Always uses `#EF4444` text/icon color (not teal when active)
- Pulsing dot indicator when SOS is active
- Minimum 48px touch target

## Mobile Bottom Nav

### Layout

```
┌──────────────────────────────────────┐
│  🏠     📁     ⚠️     💬     👤    │
│  Home  Docs   SOS   Chat  Profile   │
└──────────────────────────────────────┘
```

### Dimensions

- Height: 72px (including safe area)
- Background: `#0A0A0A`
- Border-top: 1px solid `#1A1A1A`
- Item size: 48x48px
- Icon: 24px
- Label: 10px, weight 500
- Gap between icon/label: 4px

### Items

| Item | Icon | Route |
|------|------|-------|
| Home | `home` | `/home` |
| Documents | `file-text` | `/documents` |
| SOS | `siren` | `/emergency` |
| Chat | `message-circle` | `/chat` |
| Profile | `user` | `/profile` |

### SOS Button (Center)

- **Size:** 56x56px (larger than other items)
- **Background:** `linear-gradient(135deg, #EF4444, #FF6B6B)`
- **Icon:** 28px, white
- **Border-radius:** 16px (rounded square, not circle)
- **Shadow:** `0 0 16px rgba(239,68,68,0.3)`
- Always red, never teal, even when active

### Item States

| State | Change |
|-------|--------|
| Default | Icon `#666666`, label `#666666` |
| Active | Icon `#00D4AA`, label `#00D4AA`, subtle dot below icon |
| SOS active | SOS button pulses red glow |

## Mobile Header

### Layout

```
┌──────────────────────────────────────┐
│  [Menu ☰]   Heldy        🔔  [Avatar] │
└──────────────────────────────────────┘
```

### Dimensions

- Height: 56px
- Background: `#0A0A0A`
- No bottom border (spaced from content)
- Padding: 0 16px

## Accessibility

- `<nav>` element with `aria-label="Main navigation"`
- Active item: `aria-current="page"`
- Sidebar collapse: `aria-expanded="false"`, tooltip on hover
- Bottom nav: `role="tablist"`, items `role="tab"`
- Skip-to-content link: "Skip to main content"
- Keyboard: Tab navigates items, Enter/Space activates

## Responsive Behavior

| Breakpoint | Sidebar | Header | Bottom Nav |
|------------|---------|--------|------------|
| sm (mobile) | Hidden (drawer) | Visible | Visible |
| md (tablet) | Collapsed (72px) | Visible | Hidden |
| lg (desktop) | Expanded (280px) | Visible | Hidden |

## Tailwind Classes (Web)

```tsx
// Sidebar item
<a className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
  text-[#666666] hover:text-[#A0A0A0] hover:bg-white/5
  data-[active]:text-[#00D4AA] data-[active]:bg-[rgba(0,212,170,0.1)]
  data-[active]:border-l-[3px] data-[active]:border-[#00D4AA]
  transition-colors duration-200">

// Bottom nav item
<button className="flex flex-col items-center gap-1 p-2 text-[10px] font-medium
  text-[#666666] data-[active]:text-[#00D4AA]
  min-w-[48px] min-h-[48px]">
```
