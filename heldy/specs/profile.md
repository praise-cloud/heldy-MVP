# Profile Component Spec

## Overview

User profile, settings management, and family account controls. Clean settings-list pattern on both platforms.

## Profile Page

### Layout (Web — Desktop)

```
┌──────────────────────────────────────────────────────────────────┐
│  [← Back]   Profile & Settings                                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │              [Avatar]  (96px circle)                       │  │
│  │              John Doe                                      │  │
│  │              john.doe@email.com                            │  │
│  │              [Change Photo]                                │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Personal Information                                            │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Full Name          John Doe                        [Edit]│  │
│  │  Email              john.doe@email.com               [Edit]│  │
│  │  Phone              +234 801 234 5678                [Edit]│  │
│  │  Date of Birth      Jan 15, 1990                     [Edit]│  │
│  │  Gender             Male                             [Edit]│  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Family Accounts                                                  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  👤 Jane Doe (Spouse)                      [Manage]        │  │
│  │  👤 Little Doe (Child, 8)                  [Manage]        │  │
│  │  [+ Add Family Member]                                    │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Subscription                                                     │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Current Plan: Pro (₦5,000/month)           [Manage]      │  │
│  │  Documents: 128 / Unlimited                                │  │
│  │  Storage: 2.4 GB / 50 GB                                  │  │
│  │  [Upgrade Plan]                                           │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Security                                                        │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Change Password                               [Change]    │  │
│  │  Two-Factor Authentication              [Enabled ✓]        │  │
│  │  Active Sessions (2)                       [Manage]        │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Preferences                                                     │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Language              English ▾                          │  │
│  │  Notifications         [Toggle: On]                       │  │
│  │  Emergency Sound       [Toggle: Off]                      │  │
│  │  Dark Mode             [Toggle: On] (disabled — dark only)│  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Danger Zone                                                     │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  [Delete Account]  (red outline button)                   │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### Layout (Mobile — Stacked)

```
┌──────────────────────────────┐
│  [←]   Profile          [⋯] │
├──────────────────────────────┤
│                              │
│       [Avatar] (96px)        │
│       John Doe               │
│       john.doe@email.com     │
│       [Change Photo]         │
│                              │
├──────────────────────────────┤
│  Personal Information        │
│  Full Name        John [→]   │
│  Email            john@.. [→]│
│  Phone            +234.. [→] │
│  Date of Birth    Jan 15 [→] │
│  Gender           Male    [→]│
├──────────────────────────────┤
│  Family Accounts             │
│  👤 Jane Doe (Spouse)    [→] │
│  👤 Little Doe (Child)   [→] │
│  [+ Add Family Member]       │
├──────────────────────────────┤
│  Subscription                │
│  Pro Plan — ₦5,000/month [→] │
├──────────────────────────────┤
│  Security                    │
│  Change Password         [→] │
│  2FA                    [→]  │
│  Active Sessions        [→]  │
├──────────────────────────────┤
│  Preferences                 │
│  Language             English │
│  Notifications        [====] │
│  Emergency Sound      [----] │
├──────────────────────────────┤
│                              │
│  [Delete Account]            │
│  Version 1.0.0               │
│                              │
└──────────────────────────────┘
```

## Settings Row

### Specs

- **Height:** 52px (auto for multi-line)
- **Padding:** 16px
- **Border-bottom:** 1px solid `#1A1A1A`
- **Label:** `body-lg`, `#FFFFFF`
- **Value:** `body-md`, `#666666`, right-aligned
- **Chevron:** `#333333`, 16px (if navigable)

### States

| State | Change |
|-------|--------|
| Default | As above |
| Hover (web) | Background `rgba(255,255,255,0.03)` |
| Active/Pressed | Background `rgba(255,255,255,0.05)` |

## Avatar

- **Size:** 96px (profile), 56px (provider), 48px (chat list), 36px (header), 32px (compact)
- **Border-radius:** 50% (circle)
- **Border:** 3px solid `#222222`
- **Fallback:** Initials, bg `#333333`, text `#FFFFFF`
- **Change photo:** Camera icon overlay, bottom-right

## Toggle Switch

- **Width:** 44px
- **Height:** 24px
- **Off:** bg `#333333`, knob `#666666`
- **On:** bg `#00D4AA`, knob `#FFFFFF`
- **Disabled:** Opacity 0.5
- **Transition:** 200ms ease-out

## Family Accounts

### Add Family Member Form

```
Name:          [________________________]
Relationship:  [Child ▾]
               Options: Spouse, Child, Parent, Sibling, Other
Date of Birth: [________________________]
Gender:        [Male ○] [Female ○] [Other ○]
```

### Family Member Card

- **Avatar:** 40px circle
- **Name:** `body-lg`, `#FFFFFF`
- **Relationship:** `body-sm`, `#666666`
- **Actions:** Edit (ghost), Remove (ghost, red on hover)

## Subscription Section

### Plan Display

- **Plan name:** `heading-sm`, `#FFFFFF`
- **Price:** `body-lg`, `#00D4AA`
- **Usage bars:** Progress bars for documents and storage
- **Bar bg:** `#222222`, **Bar fill:** `#00D4AA`

### Pricing Cards (Upgrade)

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   Free      │  │   Pro ⭐     │  │   Family    │
│   ₦0/month  │  │   ₦5,000/mo │  │   ₦8,000/mo │
│             │  │             │  │             │
│  10 docs    │  │  Unlimited  │  │  Unlimited  │
│  1 GB       │  │  50 GB      │  │  100 GB     │
│  Basic      │  │  Priority   │  │  Priority   │
│             │  │             │  │  + Family    │
│ [Current]   │  │ [Upgrade]   │  │ [Upgrade]   │
└─────────────┘  └─────────────┘  └─────────────┘
```

## Accessibility

- Profile page: `aria-label="Profile and settings"`
- Settings rows: `<a>` or `<button>` with `aria-label`
- Avatar: `alt="Profile photo of John Doe"`
- Toggle: `role="switch"`, `aria-checked`, `aria-label`
- Family list: `role="list"`, members `role="listitem"`
- Delete account: `aria-label="Delete account — this is irreversible"`
- Usage bars: `role="progressbar"`, `aria-valuenow`, `aria-valuemax`

## Danger Zone

- **Border:** 1px solid `rgba(239,68,68,0.3)`
- **Background:** `rgba(239,68,68,0.05)`
- **Button:** Danger variant (red outline)
- **Confirmation:** Full dialog — "Type your email to confirm deletion"
- **Action:** 30-day grace period, account recoverable within window
