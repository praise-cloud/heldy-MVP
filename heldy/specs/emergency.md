# Emergency (SOS) Spec

## Overview

Emergency features: SOS button, emergency overlay, contacts management. Designed for high-stress situations — must be simple, fast, and visible.

## SOS Button (Mobile Bottom Nav)

### Specs

- **Size:** 56x56px (larger than nav items)
- **Background:** `linear-gradient(135deg, #EF4444, #FF6B6B)`
- **Icon:** `siren`, 28px, white
- **Border-radius:** 16px (rounded square)
- **Shadow:** `0 0 16px rgba(239,68,68,0.3)`
- **Position:** Center of bottom nav (always accessible)

### States

| State | Appearance |
|-------|------------|
| Default | Red gradient, static |
| Pressed | `scale(0.95)`, deeper shadow |
| Active (SOS triggered) | Pulsing red glow, 1.5s loop |

## SOS Button (Desktop — Emergency Page)

### Layout

```
┌──────────────────────────────────────────┐
│                                          │
│         ⚠️ EMERGENCY                     │
│                                          │
│    ┌──────────────────────────────┐      │
│    │                              │      │
│    │        [SOS BUTTON]          │      │  120x120px
│    │        Tap for SOS           │      │  Red gradient
│    │                              │      │  Pulsing glow
│    └──────────────────────────────┘      │
│                                          │
│    Your emergency contacts will be       │
│    notified immediately.                 │
│                                          │
└──────────────────────────────────────────┘
```

### Desktop SOS Button Specs

- **Size:** 120x120px
- **Background:** `linear-gradient(135deg, #EF4444, #FF6B6B)`
- **Icon:** `siren`, 48px, white
- **Border-radius:** 24px
- **Shadow:** `0 0 30px rgba(239,68,68,0.4)`
- **Text below:** "Tap for SOS", `body-sm`, `#A0A0A0`

## Emergency Overlay (Active SOS)

### Layout

```
┌──────────────────────────────────────────┐
│  ⚠️  EMERGENCY ACTIVE                    │
│                                          │
│  ┌──────────────────────────────────┐    │
│  │  ⏱️ 00:32                        │    │  Countdown timer
│  │  SOS activated at 2:45 PM        │    │
│  └──────────────────────────────────┘    │
│                                          │
│  📍 Sharing your location                │
│  with 3 emergency contacts               │
│                                          │
│  ┌──────────────────────────────────┐    │
│  │  👤 Mom                          │    │  Contact card
│  │     📞 +234 801 234 5678        │    │  One-tap call
│  │     ✓ Notified 2:45 PM          │    │
│  ├──────────────────────────────────┤    │
│  │  👤 Dr. Adebayo                  │    │
│  │     📞 +234 802 345 6789        │    │
│  │     ✓ Notified 2:45 PM          │    │
│  ├──────────────────────────────────┤    │
│  │  👤 Brother                      │    │
│  │     📞 +234 803 456 7890        │    │
│  │     ✓ Notified 2:45 PM          │    │
│  └──────────────────────────────────┘    │
│                                          │
│  ┌──────────────────────────────────┐    │
│  │  📄 Share medical records        │    │  Quick share
│  │  [Select documents to share]     │    │
│  └──────────────────────────────────┘    │
│                                          │
│  [CANCEL SOS]                            │  Large, red outline
│                                          │
└──────────────────────────────────────────┘
```

### Overlay Specs

- **Background:** `#0A0A0A` with red-tinted overlay `rgba(239,68,68,0.05)`
- **Border:** 2px solid `rgba(239,68,68,0.3)` (pulsing)
- **Header:** Red background `rgba(239,68,68,0.1)`, red text
- **Timer:** `display-sm`, 700 weight, `#EF4444`
- **Contact cards:** Standard card styling, phone icon for one-tap call
- **Cancel button:** Full width, red outline, danger text

### Overlay Animation

- **Pulse:** Red border opacity oscillates 0.3→0.6, 1.5s loop
- **Timer:** Updates every second, `#EF4444`
- **Contact notification:** Green checkmark animates in when contact is notified

## Emergency Contacts Management

### Layout

```
┌──────────────────────────────────────────┐
│  Emergency Contacts               [+]    │
├──────────────────────────────────────────┤
│                                          │
│  ┌──────────────────────────────────┐    │
│  │  👤 Mom           +234 801 234.. │    │
│  │     Primary contact              │    │
│  │     [Edit] [Remove]              │    │
│  ├──────────────────────────────────┤    │
│  │  👤 Dr. Adebayo   +234 802 345.. │    │
│  │     Healthcare provider          │    │
│  │     [Edit] [Remove]              │    │
│  ├──────────────────────────────────┤    │
│  │  👤 Brother        +234 803 456.. │    │
│  │     Family member                │    │
│  │     [Edit] [Remove]              │    │
│  └──────────────────────────────────┘    │
│                                          │
│  Minimum 1 contact required              │
│  Maximum 5 contacts                      │
│                                          │
└──────────────────────────────────────────┘
```

### Add/Edit Contact Form

```
Name:     [________________________]
Phone:    [+234 ____________________]
Relationship: [Primary ▾]
          Options: Primary, Family, Healthcare Provider, Other
```

### Validation

- Name: Required, 2–50 characters
- Phone: Required, valid Nigerian format (+234...)
- Relationship: Required, select from options
- Maximum 5 contacts enforced

## Haptic Feedback (Mobile)

| Action | Pattern |
|--------|---------|
| SOS button press | Double vibration (strong) |
| SOS activated | Continuous pulse (every 2s) |
| Contact notified | Single vibration |
| SOS cancelled | Single vibration |

## Sound (Mobile)

- Optional: Play alarm sound when SOS is active (user configurable)
- Default: Off (respect user preference)
- If on: Play through device speaker (not headphone)

## Accessibility

- SOS button: `aria-label="Activate emergency SOS"`
- Overlay: `role="alert"`, `aria-live="assertive"`
- Timer: `aria-label="SOS active for 32 seconds"`
- Contact list: `role="list"`, each contact `role="listitem"`
- One-tap call: `aria-label="Call Mom at +234 801 234 5678"`
- Cancel button: `aria-label="Cancel emergency SOS"`
- High contrast: All emergency text meets 7:1 contrast ratio

## Safety Notes

- SOS cannot be accidentally triggered (requires confirmation on first tap)
- Confirmation dialog: "Activate SOS? Your emergency contacts will be notified."
- SOS remains active until manually cancelled
- Location sharing starts immediately on activation
- Medical records share is optional but encouraged
- App works offline: SOS triggers local notification, syncs when online
