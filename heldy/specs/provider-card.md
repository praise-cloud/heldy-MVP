# Provider Card Spec

## Overview

Provider cards display healthcare professionals with key info. Used in directory list and provider detail view.

## Provider Card (Directory List)

### Layout

```
┌──────────────────────────────────────┐
│  [Photo]  Dr. Adebayo Okonkwo       │  56px avatar + heading-md
│           Cardiologist               │  body-md, #A0A0A0
│           ⭐ 4.8 (124 reviews)       │  body-sm, gold star
│           📍 2.3 km • Ikeja, Lagos   │  body-sm, #666666
│                                      │
│  ┌──────────────────────────────┐    │
│  │  [Connect]                   │    │  Primary button, full width
│  └──────────────────────────────┘    │
└──────────────────────────────────────┘
```

### Card Specs

- **Width:** 100% of grid column (300–360px)
- **Background:** `#1A1A1A`
- **Border:** 1px solid `#222222`
- **Border-radius:** 16px
- **Padding:** 20px
- **Shadow:** `0 4px 12px rgba(0,0,0,0.4)`

### Avatar

- **Size:** 56px circle
- **Border:** 2px solid `#222222`
- **Fallback:** Initials on `#333333` background

### Rating

- **Star icon:** 14px, `#F1C40F`
- **Rating text:** `body-sm`, `#A0A0A0`
- **Review count:** `body-sm`, `#666666`

### Connection Status

| Status | Button/Badge |
|--------|-------------|
| Not connected | Primary button "Connect" |
| Pending request | Outline button "Pending" (disabled) |
| Connected | Green badge "Connected ✓" |
| Declined | Ghost button "Reconnect" |

### Card States

| State | Change |
|-------|--------|
| Default | Base card |
| Hover | Border `#333333`, lift 2px |
| Connected | Left border 3px solid `#10B981` |

## Provider Detail View

### Layout

```
┌──────────────────────────────────────────┐
│  [← Back]   Provider Profile             │
├──────────────────────────────────────────┤
│                                          │
│  [Photo]  Dr. Adebayo Okonkwo           │  96px avatar
│           Cardiologist                   │
│           ⭐ 4.8 (124 reviews)           │
│           📍 Ikeja, Lagos               │
│                                          │
│  [Connect / Message / Connected]         │  Action buttons
│                                          │
├──────────────────────────────────────────┤
│                                          │
│  About                                   │
│  Dr. Okonkwo is a board-certified...    │  body-lg, #A0A0A0
│                                          │
├──────────────────────────────────────────┤
│                                          │
│  Specialties                             │
│  [Cardiology] [Heart Failure] [ECG]     │  Chips
│                                          │
├──────────────────────────────────────────┤
│                                          │
│  Available Hours                         │
│  Mon-Fri: 8:00 AM - 5:00 PM            │  body-md, #A0A0A0
│  Saturday: 9:00 AM - 1:00 PM           │
│  Sunday: Closed                         │
│                                          │
├──────────────────────────────────────────┤
│                                          │
│  Reviews (124)                           │
│  ┌──────────────────────────────────┐    │
│  │ ⭐⭐⭐⭐⭐  "Excellent doctor..."   │    │  Review card
│  │ — John D., Jan 2025              │    │
│  └──────────────────────────────────┘    │
│  ┌──────────────────────────────────┐    │
│  │ ⭐⭐⭐⭐  "Very professional..."    │    │
│  │ — Sarah M., Dec 2024             │    │
│  └──────────────────────────────────┘    │
│                                          │
│  [Load more reviews]                     │
│                                          │
└──────────────────────────────────────────┘
```

### Detail Specs

- **Avatar:** 96px circle, border 3px solid `#222222`
- **Name:** `heading-lg`, 700 weight
- **Specialty:** `body-lg`, `#A0A0A0`
- **Action buttons:** Row of 2–3 buttons (Connect/Message/Connected)
- **Sections:** Separated by 1px border, 32px padding

### Review Card

- **Rating:** Star icons, gold
- **Text:** `body-lg`, `#A0A0A0`
- **Author:** `body-sm`, `#666666`
- **Date:** `body-sm`, `#666666`
- **Max display:** 3 reviews, "Load more" button

## Search & Filter

### Search Bar

- **Placeholder:** "Search providers by name or specialty..."
- **Icon:** Search (20px) on left

### Filter Chips

| Filter | Options |
|--------|---------|
| Specialty | Cardiologist, Dermatologist, GP, etc. |
| Distance | 1km, 5km, 10km, 25km |
| Rating | 4+, 3+, Any |
| Availability | Available today, This week |

## Grid Layout

- **Desktop:** 3 columns, 16px gap
- **Tablet:** 2 columns, 16px gap
- **Mobile:** 1 column, 12px gap

## Accessibility

- Card: `<a>` wrapper with `aria-label="Dr. Adebayo Okonkwo, Cardiologist, 4.8 stars"`
- Avatar: `alt="Photo of Dr. Adebayo Okonkwo"`
- Rating: `aria-label="4.8 out of 5 stars, 124 reviews"`
- Distance: `aria-label="2.3 kilometers away"`
- Connect button: `aria-label="Request connection with Dr. Adebayo Okonkwo"`
- Connected badge: `aria-label="Connected with Dr. Adebayo Okonkwo"`
- Reviews: `role="list"`, each review `role="listitem"`
