# Onboarding Component Spec

## Overview

First-run experience: splash screen, onboarding slides, and role selection. Sets the tone for the app — premium, trustworthy, simple.

## Splash Screen

### Layout

```
┌──────────────────────────────────────────┐
│                                          │
│                                          │
│                                          │
│            [Heldy Logo]                  │  Centered, 120px wide
│                                          │
│         Your health. Your vault.         │  body-lg, #666666
│                                          │
│                                          │
│                                          │
│            Loading...                    │  body-sm, #444444
└──────────────────────────────────────────┘
```

### Specs

- **Background:** `#0A0A0A`
- **Logo:** SVG, 120px width, centered
- **Tagline:** `body-lg`, `#666666`, centered
- **Loading indicator:** Subtle spinner or pulse animation
- **Duration:** 1.5–2s minimum (brand impression time)
- **Animation:** Logo fades in (500ms), tagline fades in (500ms delay)

## Onboarding Slides

### Layout

```
┌──────────────────────────────────────────┐
│                                    [Skip] │
│                                          │
│                                          │
│            [Illustration]                │  200x200px
│                                          │
│                                          │
│    Your health records,                  │  heading-lg, 700 weight
│    always accessible                     │
│                                          │
│    Upload, organize, and access your     │  body-lg, #A0A0A0
│    medical documents from anywhere.      │
│                                          │
│                                          │
│         ● ○ ○                            │  Pagination dots
│                                          │
│         [Next →]                         │  Primary button
│                                          │
└──────────────────────────────────────────┘
```

### Slide Content

#### Slide 1: Records

- **Illustration:** Document icon with shield overlay (security metaphor)
- **Title:** "Your health records, always accessible"
- **Description:** "Upload, organize, and access your medical documents from anywhere."

#### Slide 2: Sharing

- **Illustration:** Share icon connecting to provider icon
- **Title:** "Share securely with any provider"
- **Description:** "Generate time-limited links to share records with doctors, labs, and pharmacies."

#### Slide 3: Emergency

- **Illustration:** SOS/medical cross icon with alert pulse
- **Title:** "Emergency access when it matters most"
- **Description:** "One tap to alert your emergency contacts and share your medical info."

### Slide Specs

- **Background:** `#0A0A0A`
- **Illustration:** 200x200px, centered, SVG/Lottie animation
- **Title:** `heading-lg` (28px), 700 weight, `#FFFFFF`, centered, max-width 320px
- **Description:** `body-lg` (16px), 400 weight, `#A0A0A0`, centered, max-width 360px
- **Gap between illustration and title:** 32px
- **Gap between title and description:** 12px

### Pagination Dots

- **Size:** 8px circles
- **Gap:** 8px
- **Active:** `#00D4AA`, 8px
- **Inactive:** `#333333`, 8px
- **Position:** Centered, 32px below description

### Navigation

| Element | Specs |
|---------|-------|
| Skip button | Ghost button, top-right, "Skip" text, `#666666` |
| Next button | Primary gradient, centered, "Next →" |
| Last slide button | Primary gradient, "Get Started" |

### Transitions

- **Slide change:** `transform: translateX()` with 300ms ease-out-quart
- **Direction:** Left on next, right on previous
- **Illustration:** Subtle scale + fade (0.95→1, opacity 0→1)

## Role Selection (Post-Onboarding)

### Layout

```
┌──────────────────────────────────────────┐
│                                          │
│    How will you use Heldy?               │  heading-lg, centered
│                                          │
│    ┌────────────────────────────────┐    │
│    │  👤  I'm a patient             │    │  Option card
│    │      Manage my health records  │    │
│    └────────────────────────────────┘    │
│                                          │
│    ┌────────────────────────────────┐    │
│    │  🏥  I'm a healthcare provider │    │  Option card
│    │      Connect with patients     │    │
│    └────────────────────────────────┘    │
│                                          │
│    ┌────────────────────────────────┐    │
│    │  👨‍👩‍👧  I manage family records   │    │  Option card
│    │      For my dependents         │    │
│    └────────────────────────────────┘    │
│                                          │
│    [Continue →]                          │  Primary button
│                                          │
└──────────────────────────────────────────┘
```

### Option Card Specs

- **Width:** 100%, max-width 400px
- **Background:** `#1A1A1A`
- **Border:** 1px solid `#222222`
- **Border-radius:** 16px
- **Padding:** 20px
- **Icon:** 32px, left-aligned
- **Title:** `body-lg`, 600 weight, `#FFFFFF`
- **Description:** `body-md`, `#666666`
- **Gap between icon and text:** 16px

### Option Card States

| State | Change |
|-------|--------|
| Default | Base card |
| Hover | Border `#333333` |
| Selected | Border `#00D4AA`, bg `rgba(0,212,170,0.05)`, checkmark icon |

## Accessibility

- Splash: `aria-busy="true"` while loading
- Slides: `role="region"`, `aria-roledescription="slide"`, `aria-label="Slide 1 of 3"`
- Skip button: `aria-label="Skip onboarding"`
- Pagination: `role="tablist"`, dots `role="tab"`, `aria-selected`
- Next/Previous: `aria-label="Next slide"` / `aria-label="Previous slide"`
- Role selection: `role="radiogroup"`, options `role="radio"`, `aria-checked`
- Keyboard: Arrow keys navigate slides, Enter activates selected option
- Reduced motion: No slide animation, instant transition

## Responsive

- Same layout on all screen sizes
- On mobile: Full-screen, swipeable slides (touch gesture)
- On desktop: Click to navigate, no swipe

## Flutter Notes

```dart
// Onboarding page
PageView(
  controller: pageController,
  children: [
    OnboardingSlide(
      illustration: 'assets/illustrations/records.svg',
      title: 'Your health records, always accessible',
      description: 'Upload, organize, and access...',
    ),
    // ...
  ],
)
```
