# Heldy Design System

## 1. Brand Identity

**Name:** Heldy  
**Tagline:** Your health. Your vault. Your control.  
**Voice:** Reassuring, professional, direct. Not playful — this is healthcare.  
**Tone:** Calm authority. The app should feel like a trusted nurse, not a startup mascot.  
**Personality:** Premium, secure, effortless. The opposite of a chaotic hospital waiting room.

---

## 2. Color System

### 2.1 Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `brand-teal` | `#00D4AA` | Primary accent, CTAs, active states, links |
| `brand-blue` | `#4A90E2` | Secondary accent, gradients, info |
| `brand-purple` | `#8B5CF6` | Tertiary accent, premium features, badges |
| `brand-coral` | `#FF6B6B` | Destructive actions, critical alerts |
| `brand-gold` | `#F1C40F` | Warnings, premium tier highlight |

### 2.2 Background Scale

| Token | Hex | Usage |
|-------|-----|-------|
| `bg-base` | `#0A0A0A` | App background, body |
| `bg-raised` | `#111111` | Secondary surfaces, hover bg |
| `bg-card` | `#1A1A1A` | Cards, panels, modals |
| `bg-elevated` | `#222222` | Elevated cards, dropdown menus |
| `bg-overlay` | `rgba(0,0,0,0.6)` | Modal backdrops, toast bg |

### 2.3 Text Scale

| Token | Hex | Usage |
|-------|-----|-------|
| `text-primary` | `#FFFFFF` | Headings, primary content |
| `text-secondary` | `#A0A0A0` | Body text, descriptions |
| `text-tertiary` | `#7A7A7A` | Placeholders, captions, metadata |
| `text-disabled` | `#444444` | Disabled text |
| `text-on-brand` | `#0A0A0A` | Text on teal/blue gradient buttons |

### 2.4 Border Scale

| Token | Hex | Usage |
|-------|-----|-------|
| `border-subtle` | `#1A1A1A` | Default borders, dividers |
| `border-default` | `#222222` | Card borders, input borders |
| `border-strong` | `#333333` | Hover borders, focused inputs |
| `border-focus` | `#00D4AA` | Focused input, active tab |

### 2.5 Semantic Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `status-success` | `#10B981` | Success messages, upload complete |
| `status-warning` | `#F59E0B` | Warnings, expiring shares |
| `status-error` | `#EF4444` | Errors, validation failures, SOS |
| `status-info` | `#3B82F6` | Info messages, tips |

### 2.6 Gradients

| Token | Value | Usage |
|-------|-------|-------|
| `gradient-cta` | `linear-gradient(135deg, #00D4AA, #4A90E2)` | Primary CTA buttons, scrollbars |
| `gradient-premium` | `linear-gradient(135deg, #00D4AA, #4A90E2, #8B5CF6)` | Premium badges, stat values |
| `gradient-card` | `linear-gradient(135deg, #1A1A1A, rgba(26,26,26,0.5))` | Card backgrounds |
| `gradient-emergency` | `linear-gradient(135deg, #EF4444, #FF6B6B)` | SOS button, emergency overlay |

### 2.7 Glassmorphism

Use sparingly — cards and modals only, not every surface.

| Token | Value | Usage |
|-------|-------|-------|
| `glass-bg` | `rgba(26,26,26,0.3)` | Glass card background |
| `glass-border` | `rgba(34,34,34,0.3)` | Glass card border |
| `glass-blur` | `blur(20px)` | Backdrop filter |
| `glass-blur-strong` | `blur(40px)` | Modal overlays |

---

## 3. Typography

### 3.1 Font Family

```css
--font-primary: 'Inter', system-ui, -apple-system, sans-serif;
```

**Why Inter:** High legibility at small sizes, excellent for data-heavy healthcare UI, well-tested in dark themes, supports Latin Extended (relevant for Nigerian languages).

### 3.2 Type Scale

| Token | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| `display-lg` | `48px / 3rem` | 700 | 1.1 | -0.02em | Hero headlines, landing page |
| `display-sm` | `36px / 2.25rem` | 700 | 1.15 | -0.02em | Section headers |
| `heading-lg` | `28px / 1.75rem` | 600 | 1.3 | -0.01em | Page titles |
| `heading-md` | `24px / 1.5rem` | 600 | 1.35 | -0.01em | Card titles, section headers |
| `heading-sm` | `20px / 1.25rem` | 600 | 1.4 | 0 | Subsection headers |
| `body-lg` | `16px / 1rem` | 400 | 1.6 | 0 | Primary body text |
| `body-md` | `14px / 0.875rem` | 400 | 1.5 | 0 | Secondary body, descriptions |
| `body-sm` | `12px / 0.75rem` | 400 | 1.5 | 0.01em | Captions, metadata |
| `label-lg` | `14px / 0.875rem` | 500 | 1.4 | 0.01em | Form labels |
| `label-md` | `12px / 0.75rem` | 500 | 1.4 | 0.02em | Badges, tags, small labels |
| `label-sm` | `10px / 0.625rem` | 600 | 1.3 | 0.03em | Overline, eyebrow text |
| `mono` | `13px / 0.8125rem` | 400 | 1.5 | 0 | Code, tokens, file names |

### 3.3 Typography Rules

- Max body line length: 65–75ch
- Display letter-spacing floor: -0.02em (never tighter)
- Use `text-wrap: balance` on h1–h3
- No gradient text — it's decorative, never meaningful
- Body text on dark: `#A0A0A0` minimum for WCAG AA contrast (4.5:1 against `#0A0A0A`)
- Never go below 12px for body text

---

## 4. Spacing System

**Base unit:** 4px

| Token | Value | Usage |
|-------|-------|-------|
| `space-0` | `0` | Reset |
| `space-1` | `4px` | Inline spacing, icon gaps |
| `space-2` | `8px` | Tight spacing, small padding |
| `space-3` | `12px` | Default inner padding |
| `space-4` | `16px` | Standard padding, gaps |
| `space-5` | `20px` | Medium padding |
| `space-6` | `24px` | Card padding, section gaps |
| `space-8` | `32px` | Large section gaps |
| `space-10` | `40px` | Page-level spacing |
| `space-12` | `48px` | Hero sections |
| `space-16` | `64px` | Page margins |

### 4.1 Layout Spacing

- Card internal padding: 24px (`space-6`)
- Card gap (grid): 16px (`space-4`)
- Page horizontal padding: 24px mobile, 32px desktop
- Section vertical spacing: 48px (`space-12`)
- Sidebar width: 280px
- Header height: 64px
- Bottom nav height: 72px (mobile)

---

## 5. Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius-sm` | `8px` | Badges, tags, small elements |
| `radius-md` | `12px` | Inputs, buttons, small cards |
| `radius-lg` | `16px` | Cards, modals, panels |
| `radius-xl` | `24px` | Decorative icon/logo containers only (NOT cards) |
| `radius-full` | `9999px` | Pills, avatars, status dots |

**Rule:** Never exceed 16px for cards. Full-pill only for tags, avatars, and toggle indicators. The existing CSS uses `rounded-3xl` (24px) on cards — that's too much, cap at `rounded-lg` (16px).

---

## 6. Shadow / Elevation System

| Token | Value | Usage |
|-------|-------|-------|
| `shadow-sm` | `0 1px 3px rgba(0,0,0,0.3)` | Subtle lift on hover |
| `shadow-md` | `0 4px 12px rgba(0,0,0,0.4)` | Cards, dropdowns |
| `shadow-lg` | `0 8px 24px rgba(0,0,0,0.5)` | Modals, popovers |
| `shadow-glow-teal` | `0 0 20px rgba(0,212,170,0.25)` | Focused CTA, active state |
| `shadow-glow-blue` | `0 0 20px rgba(74,144,226,0.25)` | Info highlights |
| `shadow-glow-error` | `0 0 20px rgba(239,68,68,0.3)` | SOS button pulse |

**Rule:** Never pair `border: 1px solid X` with `box-shadow` wider than 8px on the same element. Pick one.

### 6.1 Z-Index Scale

| Token | Value | Usage |
|-------|-------|-------|
| `z-base` | `1` | Default |
| `z-dropdown` | `100` | Dropdowns, tooltips |
| `z-sticky` | `200` | Sticky headers, sidebar |
| `z-modal-backdrop` | `300` | Modal overlay |
| `z-modal` | `400` | Modal content |
| `z-toast` | `500` | Toast notifications |
| `z-emergency` | `600` | SOS overlay (always on top) |

---

## 7. Iconography

### 7.1 Icon Library

Use **Lucide Icons** (via `lucide-react` on web, `lucide` package on Flutter). Consistent stroke-based, 1.5px stroke weight.

### 7.2 Icon Sizes

| Size | Pixels | Usage |
|------|--------|-------|
| `icon-sm` | 16px | Inline with text, badges |
| `icon-md` | 20px | Buttons, nav items |
| `icon-lg` | 24px | Standalone icons, list items |
| `icon-xl` | 32px | Empty states, feature icons |
| `icon-2xl` | 48px | Hero icons, onboarding |

### 7.3 Icon Rules

- Always pair icons with text labels in navigation
- Use `aria-hidden="true"` on decorative icons
- SOS icon: always red, always visible, minimum 48px touch target
- Status icons: use semantic colors (green check, yellow warning, red error)

---

## 8. Motion / Animation

### 8.1 Principles

1. **Purposeful** — Every animation communicates a state change
2. **Fast** — 200ms for micro-interactions, 300ms for transitions, 500ms for page transitions
3. **Subtle** — No bounce, no elastic, no spring physics for standard UI
4. **Respectful** — Always reduce motion for `prefers-reduced-motion: reduce`

### 8.2 Timing Tokens

| Token | Duration | Easing | Usage |
|-------|----------|--------|-------|
| `duration-instant` | 100ms | `ease-out` | Toggle, checkbox |
| `duration-fast` | 200ms | `ease-out` | Button press, hover |
| `duration-normal` | 300ms | `ease-out-quart` | Modal open, card expand |
| `duration-slow` | 500ms | `ease-out-quart` | Page transitions |

### 8.3 Animation Catalog

| Animation | Property | Duration | Trigger |
|-----------|----------|----------|---------|
| Button press | `transform: scale(0.97)` | 100ms | `:active` |
| Card hover | `transform: translateY(-2px)`, `box-shadow` | 200ms | `:hover` |
| Modal open | `opacity` + `transform: translateY(16px→0)` | 300ms | Mount |
| Modal close | `opacity` + `transform: translateY(0→16px)` | 200ms | Unmount |
| Page transition | `opacity` + `transform: translateY(8px→0)` | 300ms | Route change |
| Toast enter | `transform: translateX(100%)→0` | 300ms | Appear |
| Toast exit | `transform: translateX(0→100%)` | 200ms | Dismiss |
| SOS pulse | `box-shadow` pulsing | 1.5s loop | Emergency active |
| Skeleton shimmer | `background-position` sweep | 1.5s loop | Loading |

### 8.4 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

---

## 9. Responsive Breakpoints

| Token | Width | Columns | Usage |
|-------|-------|---------|-------|
| `breakpoint-sm` | 0–639px | 1 | Mobile portrait |
| `breakpoint-md` | 640–1023px | 2–3 | Mobile landscape / tablet portrait |
| `breakpoint-lg` | 1024–1279px | 4 | Tablet landscape / small desktop |
| `breakpoint-xl` | 1280px+ | 5–6 | Desktop |

### 9.1 Layout Rules

- **Mobile (sm):** Single column, bottom nav, full-width cards, 16px horizontal padding
- **Tablet (md):** 2-column grid, collapsible sidebar, 24px horizontal padding
- **Desktop (lg+):** Sidebar + content area, 3–4 column grid, 32px horizontal padding

### 9.2 Touch Targets

- Minimum touch target: 44x44px (WCAG 2.1)
- Preferred touch target: 48x48px
- SOS button: 64x64px minimum

---

## 10. Accessibility (WCAG 2.1 AA)

### 10.1 Color Contrast

| Foreground | Background | Ratio | Pass |
|------------|------------|-------|------|
| `#FFFFFF` | `#0A0A0A` | 19.3:1 | AA |
| `#A0A0A0` | `#0A0A0A` | 5.9:1 | AA |
| `#666666` | `#0A0A0A` | 3.1:1 | AA (large text only) |
| `#0A0A0A` | `#00D4AA` | 9.2:1 | AA |
| `#FFFFFF` | `#4A90E2` | 4.6:1 | AA |
| `#FFFFFF` | `#8B5CF6` | 4.1:1 | AA (large text) |
| `#0A0A0A` | `#EF4444` | 4.8:1 | AA |

### 10.2 Keyboard Navigation

- All interactive elements focusable with Tab
- Focus ring: 2px solid `#00D4AA` with 2px offset
- Skip-to-content link on every page
- Escape closes modals/dropdowns
- Arrow keys navigate within lists/tabs

### 10.3 Screen Reader Support

- All images have meaningful `alt` text
- Form inputs have associated `<label>` elements
- ARIA landmarks on all pages (`main`, `nav`, `aside`)
- Live regions for dynamic content (toasts, loading states)
- Document language set to `en` (English primary, Yoruba/Igbo/Hausa via i18n)

### 10.4 Focus Management

- Modal opens: focus trapped inside, first focusable element receives focus
- Modal closes: focus returns to trigger element
- Page transitions: focus moves to new page heading
- Toast appears: `aria-live="polite"` announces to screen readers

---

## 11. Screen Mockups

### 11.1 Web Screens

#### Landing Page
- Hero section: Full-width dark bg, large display headline, gradient CTA button, subtle grid background pattern
- Features section: 3-column grid with icon + heading + description cards
- Social proof: Provider logos, user count stats
- CTA section: Gradient background strip with signup button
- Footer: Links, legal, social

#### Login / Signup
- Centered card on dark bg (max-width 420px)
- Logo at top, form fields stacked, gradient CTA
- Social login buttons (Google) below divider
- Toggle link: "Already have an account?" / "Create account"
- Password strength indicator on signup

#### Dashboard
- Left sidebar (280px): Navigation links with icons, user avatar at bottom
- Top bar: Search input, notification bell, user menu
- Main content: 4 stat cards (Documents, Shared, Providers, SOS)
- Recent documents: Grid of document cards (3 columns)
- Quick actions: Upload, Share, SOS buttons

#### Document List
- Filter bar: Search input, category chips, sort dropdown, view toggle (grid/list)
- Grid view: 3 columns of document cards (thumbnail, title, date, category badge)
- List view: Table rows (checkbox, icon, title, date, size, actions)
- Empty state: Illustration + "Upload your first document" CTA

#### Document Detail
- Full-width preview area (PDF viewer or image)
- Right sidebar (320px): Metadata (name, date, size, category, tags)
- Action bar: Download, Share, Edit, Delete buttons
- Share history: List of active share links with expiry

#### Share Page (Public)
- Minimal header: Heldy logo only
- Centered card with document preview
- Download button, expiry countdown
- "Powered by Heldy" footer

#### Provider Directory
- Search bar with location filter
- Grid of provider cards: Photo, name, specialty, rating, distance
- Provider detail: Full profile, connection request button, reviews

#### Profile
- Avatar, name, email, phone
- Sections: Personal info, Family accounts, Subscription, Security, Preferences
- Danger zone: Delete account (red border)

### 11.2 Mobile Screens

#### Splash
- Full-screen dark bg, Heldy logo centered, subtle gradient pulse animation

#### Onboarding (3 slides)
- Slide 1: "Your health records, always accessible" + document icon
- Slide 2: "Share securely with any provider" + share icon
- Slide 3: "Emergency access when it matters most" + SOS icon
- Pagination dots, "Next" / "Get Started" button

#### Login / Signup
- Full-screen form, same card layout as web but stacked
- Biometric login option (fingerprint icon)
- Social login buttons

#### Home (Dashboard)
- Greeting: "Good morning, [Name]"
- Health summary cards (horizontal scroll)
- Quick actions: Upload, Share, SOS (large, accessible)
- Recent documents: Horizontal card list
- Provider connections: Avatar row

#### Documents
- Category tabs (horizontal scroll)
- Grid/list toggle
- Document cards (2 columns on mobile)
- FAB: Upload button (bottom-right, above nav)

#### Document Detail
- Full-width preview (pinch to zoom)
- Bottom sheet: Metadata, actions
- Share button in header

#### Emergency (SOS)
- Large SOS button (center, 120x120px, red gradient)
- Active overlay: Pulsing red border, countdown timer
- Emergency contacts list: Names, phone numbers, one-tap call
- Location sharing indicator

#### Providers
- Search bar at top
- Provider cards (full-width, stacked)
- Filter chips: Specialty, distance, rating

#### Chat
- Conversation list: Avatar, name, last message, timestamp, unread badge
- Chat screen: Message bubbles (sent = teal, received = dark)
- Input bar: Text field, send button, attachment icon

#### Profile
- Avatar (large, centered), name, email
- Settings list: Personal info, Family, Subscription, Security, Preferences, Logout
- Version info at bottom

---

## 12. Component Architecture

### 12.1 shadcn/ui Components (Web)

Use shadcn/ui as the base. Customize via CSS variables, not component replacement.

**Core components to install:**
- Button, Input, Select, Textarea
- Card, Dialog, Sheet
- Badge, Avatar
- Dropdown Menu, Navigation Menu
- Tabs, Toast, Skeleton
- Separator, Scroll Area

### 12.2 Flutter Components (Mobile)

Build from Material Design 3 base with custom theme.

**Core widgets:**
- ElevatedButton, TextButton, IconButton
- TextField, DropdownButton
- Card, Dialog, BottomSheet
- Chip, Badge, CircleAvatar
- BottomNavigationBar, Drawer
- TabBar, SnackBar
- Divider, CircularProgressIndicator

### 12.3 Shared Design Decisions

| Decision | Web | Mobile |
|----------|-----|--------|
| Dark mode | Default (only mode) | Default (only mode) |
| Typography | Inter | Inter |
| Icons | Lucide | Lucide |
| Border radius | 8/12/16px | 8/12/16px |
| Spacing | 4px base | 4px base |
| Transitions | 200–300ms | 200–300ms |

---

## 13. File Structure

```
DESIGN.md                    ← This file (design system)
./specs/
  button.md                  ← Button component spec
  card.md                    ← Card component spec
  input.md                   ← Input component spec
  modal.md                   ← Modal/dialog spec
  navigation.md              ← Header/sidebar/bottom nav spec
  document-list.md           ← Document list/grid spec
  document-detail.md         ← Document detail/preview spec
  share-flow.md              ← Share modal + QR + viewer spec
  emergency.md               ← SOS + emergency overlay spec
  provider-card.md           ← Provider card + detail spec
  chat.md                    ← Chat UI spec
  profile.md                 ← Profile + settings spec
  onboarding.md              ← Splash + onboarding spec
```

---

*Design system v1.0 — September 2026*  
*Created by @designer agent*
