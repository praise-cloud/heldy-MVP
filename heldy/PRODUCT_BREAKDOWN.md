# Heldy — Complete Product Breakdown & Rebuild Plan

## 1. Executive Summary

**Heldy** is a patient-centric medical records platform targeting the Nigerian healthcare market. It enables users to upload, organize, share, and access health documents from a unified vault, with emergency SOS capabilities and healthcare provider connections.

**Current State:** Two incomplete codebases (web MVP + mobile prototype) with significant feature divergence, no tests, and core functionality partially implemented.

**Goal:** Rebuild both web and mobile from scratch with a unified architecture, shared API layer, and production-ready quality.

---

## 2. Current State Analysis

### 2.1 Web App (Next.js 14)

| Area | Status | Notes |
|------|--------|-------|
| **Stack** | Next.js 14, React 18, TypeScript, Tailwind | Modern but basic |
| **Auth** | ✅ Working | JWT + bcrypt, signup/login/logout/forgot-password |
| **Dashboard** | ⚠️ Partial | Stats, document grid, upload modal, share modal |
| **Document Upload** | ⚠️ Partial | UI exists, API exists, but no file storage wiring |
| **Document Sharing** | ⚠️ Partial | Token generation works, no share link viewer |
| **Categories** | ⚠️ Partial | API exists, no UI for management |
| **Provider Directory** | ❌ Not built | Schema exists, no UI or API |
| **Emergency SOS** | ❌ Not built | Schema exists, no UI or API |
| **Wallet/Payments** | ❌ Not built | Stripe schema only |
| **Chat** | ❌ Not built | No implementation |
| **Marketplace** | ❌ Not built | No implementation |
| **Tests** | ❌ None | Zero test coverage |
| **CI/CD** | ❌ None | No pipeline |

### 2.2 Mobile App (React Native / Expo)

| Area | Status | Notes |
|------|--------|-------|
| **Stack** | Expo 54, React Native 0.81, React Navigation | Modern |
| **Auth** | ✅ Working | Supabase auth, onboarding flow |
| **Home Screen** | ✅ Built | Health summary, quick actions, stories |
| **Documents** | ✅ Built | List, detail, upload screens |
| **Emergency** | ✅ Built | SOS screen with overlay |
| **Providers** | ✅ Built | List + add provider screens |
| **Chat** | ✅ Built | Chat list + chat screen (dummy data) |
| **Marketplace** | ✅ Built | Provider marketplace (dummy data) |
| **Wallet** | ✅ Built | Balance + transactions (dummy data) |
| **Shares** | ✅ Built | Shares screen |
| **Profile** | ✅ Built | User profile screen |
| **ZenBracelet** | ✅ Built | IoT device integration screen |
| **Onboarding** | ✅ Built | Splash + onboarding slides + role selection |
| **Tests** | ❌ None | Zero test coverage |
| **Real Backend** | ❌ Mostly dummy | Most screens use hardcoded dummy data |

### 2.3 Feature Comparison

| Feature | Web | Mobile | Priority |
|---------|-----|--------|----------|
| Auth (signup/login) | ✅ | ✅ | Core |
| Onboarding | ❌ | ✅ | High |
| Dashboard/Home | ⚠️ | ✅ | Core |
| Document Upload | ⚠️ | ✅ | Core |
| Document List | ⚠️ | ✅ | Core |
| Document Detail | ❌ | ✅ | Core |
| Document Sharing | ⚠️ | ✅ | High |
| Categories | ⚠️ | ❌ | Medium |
| Provider Directory | ❌ | ✅ | High |
| Emergency SOS | ❌ | ✅ | Critical |
| Chat | ❌ | ✅ | Medium |
| Marketplace | ❌ | ✅ | Medium |
| Wallet | ❌ | ✅ | Low |
| Profile | ❌ | ✅ | High |
| ZenBracelet | ❌ | ✅ | Low (IoT) |
| Family Accounts | ❌ | ❌ | Medium |
| Health Insights | ❌ | ❌ | Medium |

---

## 3. Architecture Issues (Current)

### 3.1 Critical Issues

1. **Dual codebase with no shared logic** — Web (Next.js) and Mobile (Expo) are completely independent projects with duplicated auth, API calls, and data models.

2. **No real API layer** — Web uses Next.js API routes directly hitting Supabase. Mobile uses Supabase client directly. No unified REST/GraphQL API.

3. **Dummy data everywhere** — Mobile app is 80% hardcoded dummy data. Not production-ready.

4. **No file storage wiring** — Upload UI exists but files aren't actually stored in Supabase Storage.

5. **Security gaps** — Custom JWT alongside Supabase Auth creates confusion. Rate limiting uses in-memory Map (lost on restart).

6. **No tests** — Zero test coverage on both platforms.

### 3.2 Design Issues

1. **Inconsistent UI** — Web uses dark theme with teal/blue gradients. Mobile uses different color scheme.

2. **No design system** — No shared tokens, components, or patterns.

3. **Missing error states** — No error boundaries, no empty states, no loading skeletons.

4. **No offline support** — Mobile app has no offline capability.

### 3.3 Data Issues

1. **Schema bloat** — 13 tables but many are unused (invoices, waiting_list, emergency_alert_responses).

2. **No migration strategy** — SQL files with `DROP TABLE IF EXISTS` are destructive.

3. **No seeding strategy** — seed.sql exists but content unknown.

---

## 4. Rebuild Strategy

### 4.1 Architecture Decision: Unified Backend API

**Decision:** Build a single REST API that both web and mobile consume.

```
┌─────────────────┐     ┌─────────────────┐
│   Web (Next.js) │     │ Mobile (Expo)   │
│   React 19      │     │ React Native    │
└────────┬────────┘     └────────┬────────┘
         │                       │
         └───────────┬───────────┘
                     │
            ┌────────▼────────┐
            │   REST API      │
            │   Node.js       │
            │   Express 5     │
            │   Prisma ORM    │
            └────────┬────────┘
                     │
            ┌────────▼────────┐
            │   PostgreSQL    │
            │   (Supabase)    │
            └─────────────────┘
```

**Why not Supabase direct?**
- Mobile app bypasses RLS by using service role
- No business logic layer (validation, rate limiting, audit)
- Hard to add features like email notifications, webhooks
- Custom JWT + Supabase Auth confusion

### 4.2 Tech Stack (Rebuild)

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Web Frontend** | Next.js 15, React 19, TypeScript, Tailwind, shadcn/ui | Modern React, great DX, shadcn for consistent components |
| **Mobile** | Flutter 3.x, Dart, Material Design 3, Riverpod, GoRouter | Beautiful UI, cross-platform, strong typing, great performance |
| **API** | Node.js, Express 5, TypeScript, Prisma ORM | Type-safe, great ecosystem, Prisma for DB |
| **Database** | PostgreSQL (Supabase-hosted) | Keep Supabase for hosting, but use Prisma instead of raw SQL |
| **Auth** | NextAuth.js (web) / Supabase Auth (API) | Battle-tested, handles sessions properly |
| **Storage** | Supabase Storage / AWS S3 | File uploads, medical documents |
| **Email** | Resend / SendGrid | Transactional emails |
| **Payments** | Stripe | Subscriptions, invoicing |
| **Real-time** | Supabase Realtime / Socket.io | Chat, emergency alerts |
| **Testing** | Vitest (API), Playwright (E2E web), Flutter test + Integration test (mobile) | Comprehensive coverage |
| **CI/CD** | GitHub Actions + Codemagic (Flutter) | Automated testing, deployment |

### 4.3 Database Schema (Simplified)

```sql
-- Core Tables (Keep)
users                    → auth + profile + subscription
documents                → file metadata + category
document_categories      → user-defined categories
document_shares          → time-limited share tokens
healthcare_providers     → provider directory
provider_connections     → user ↔ provider

-- New Tables (Add)
health_records           → structured health data (vitals, labs)
family_members           → family account management
notifications            → push/email notifications
chat_messages            → provider-patient messaging
emergency_contacts       → emergency contact list

-- Remove Tables (Drop)
invoices                 → move to Stripe
waiting_list             → move to Mailchimp
emergency_alert_responses → simplify emergency flow
activity_logs → use audit_log with better structure
```

---

## 5. Feature Specification (Rebuild)

### 5.1 Phase 1: Foundation (Weeks 1-4)

**Goal:** Working auth, database, API skeleton, basic web + mobile shells.

| Task | Web | Mobile | API |
|------|-----|--------|-----|
| Project setup | Next.js 15 + shadcn | Expo + React Navigation | Express + Prisma |
| Database schema | — | — | Prisma schema + migrations |
| Auth system | NextAuth.js | Supabase Auth | JWT middleware |
| User profile | Profile page | Profile screen | CRUD endpoints |
| CI/CD | GitHub Actions | EAS Build | GitHub Actions |

### 5.2 Phase 2: Core Features (Weeks 5-8)

**Goal:** Document management, the core value proposition.

| Task | Web | Mobile | API |
|------|-----|--------|-----|
| Document upload | Upload UI + drag-drop | Camera/gallery picker | Upload + storage |
| Document list | Grid/list view | FlatList | List + filter + search |
| Document detail | Preview modal | Detail screen | Get + metadata |
| Categories | Category manager | Category chips | CRUD endpoints |
| Document sharing | Share modal + QR | Share screen | Token generation |
| Share viewer | Public share page | — | Public endpoint |

### 5.3 Phase 3: Provider Network (Weeks 9-12)

**Goal:** Healthcare provider directory and connections.

| Task | Web | Mobile | API |
|------|-----|--------|-----|
| Provider directory | Search + map | List + detail | Search + geolocation |
| Provider profile | Detail page | Detail screen | CRUD endpoints |
| Connect request | Connect button | Connect flow | Connection management |
| Provider dashboard | Provider portal | — | Provider auth + views |

### 5.4 Phase 4: Emergency & Chat (Weeks 13-16)

**Goal:** Emergency SOS and provider communication.

| Task | Web | Mobile | API |
|------|-----|--------|-----|
| Emergency SOS | SOS page | SOS button + overlay | Alert creation + notification |
| Emergency contacts | Contact manager | Contact list | CRUD endpoints |
| Real-time alerts | WebSocket | Push notifications | Socket.io / FCM |
| Chat | Chat UI | Chat screen | Messages + real-time |
| Chat list | Conversation list | Chat list | List + unread count |

### 5.5 Phase 5: Monetization (Weeks 17-20)

**Goal:** Stripe integration, subscriptions, family accounts.

| Task | Web | Mobile | API |
|------|-----|--------|-----|
| Pricing page | Pricing cards | Subscription screen | Stripe checkout |
| Subscription mgmt | Billing portal | Manage subscription | Webhook handling |
| Family accounts | Family settings | Family screen | Family CRUD |
| Usage limits | Limit enforcement | Limit display | Tier-based limits |

### 5.6 Phase 6: Polish & Launch (Weeks 21-24)

**Goal:** Testing, performance, security, launch prep.

| Task | Web | Mobile | API |
|------|-----|--------|-----|
| E2E tests | Playwright | Detox | Integration tests |
| Performance | Lighthouse 90+ | 60fps | Load testing |
| Security audit | OWASP checklist | — | Penetration test |
| Accessibility | WCAG 2.1 AA | Accessibility | — |
| Documentation | User docs | In-app guides | API docs |

---

## 6. API Contract (Draft)

### Authentication
```
POST   /api/auth/signup          → Create account
POST   /api/auth/login           → Get JWT token
POST   /api/auth/logout          → Invalidate token
POST   /api/auth/refresh         → Refresh token
POST   /api/auth/forgot-password → Send reset email
POST   /api/auth/reset-password  → Reset password
```

### Users
```
GET    /api/users/me             → Get current user profile
PUT    /api/users/me             → Update profile
DELETE /api/users/me             → Delete account
```

### Documents
```
GET    /api/documents            → List user's documents
POST   /api/documents            → Upload new document
GET    /api/documents/:id        → Get document details
PUT    /api/documents/:id        → Update metadata
DELETE /api/documents/:id        → Soft delete document
GET    /api/documents/:id/download → Download file
```

### Categories
```
GET    /api/categories           → List user's categories
POST   /api/categories           → Create category
PUT    /api/categories/:id       → Update category
DELETE /api/categories/:id       → Delete category
```

### Shares
```
GET    /api/shares               → List user's shares
POST   /api/shares               → Create share link
DELETE /api/shares/:id           → Revoke share
GET    /api/shared/:token        → Public: view shared doc
```

### Providers
```
GET    /api/providers            → Search providers
GET    /api/providers/:id        → Get provider details
POST   /api/providers/:id/connect → Request connection
PUT    /api/connections/:id      → Accept/decline connection
```

### Emergency
```
POST   /api/emergency/alert      → Create SOS alert
DELETE /api/emergency/alert      → Cancel alert
GET    /api/emergency/contacts   → List emergency contacts
POST   /api/emergency/contacts   → Add emergency contact
```

### Chat
```
GET    /api/chat/conversations   → List conversations
GET    /api/chat/:id/messages    → Get messages
POST   /api/chat/:id/messages    → Send message
```

---

## 7. Design System (Foundation)

### 7.1 Color Palette

```css
/* Primary */
--heldy-teal: #00D4AA;
--heldy-blue: #4A90E2;
--heldy-purple: #8B5CF6;

/* Background */
--bg-primary: #0A0A0A;
--bg-secondary: #111111;
--bg-card: #1A1A1A;
--bg-elevated: #222222;

/* Text */
--text-primary: #FFFFFF;
--text-secondary: #A0A0A0;
--text-tertiary: #666666;

/* Status */
--success: #10B981;
--warning: #F59E0B;
--error: #EF4444;
--info: #3B82F6;
```

### 7.2 Typography

```
Display:    Inter 700, 32-48px
Heading:    Inter 600, 24-28px
Body:       Inter 400, 16px
Caption:    Inter 400, 12-14px
```

### 7.3 Spacing Scale

```
4px → 8px → 12px → 16px → 20px → 24px → 32px → 40px → 48px → 64px
```

### 7.4 Component Tokens

```css
/* Border Radius */
--radius-sm: 8px;
--radius-md: 12px;
--radius-lg: 16px;
--radius-xl: 24px;
--radius-full: 9999px;

/* Shadows */
--shadow-sm: 0 1px 2px rgba(0,0,0,0.3);
--shadow-md: 0 4px 12px rgba(0,0,0,0.4);
--shadow-lg: 0 8px 24px rgba(0,0,0,0.5);
--shadow-glow: 0 0 20px rgba(0,212,170,0.3);
```

---

## 8. Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Scope creep | High | Strict phase gates, MVP-first |
| Mobile complexity | High | Start with web, mobile in Phase 2 |
| Security vulnerabilities | Critical | Security audit in Phase 6, OWASP checklist |
| Performance issues | Medium | Load testing, CDN, caching strategy |
| Budget overrun | Medium | Fixed-price phases, weekly check-ins |
| Timeline slippage | Medium | Buffer weeks, parallel workstreams |

---

## 9. Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Test coverage | 80%+ | Jest/Vitest reports |
| Lighthouse score | 90+ | Web performance |
| App store rating | 4.5+ | User reviews |
| Time to upload | <3s | User testing |
| Share link generation | <1s | API response time |
| Emergency alert delivery | <5s | End-to-end test |
| Zero critical security issues | 0 | Security audit |

---

## 10. Next Steps

1. **Review this document** — Confirm scope, priorities, and timeline
2. **Design phase** — Create design system + UI mockups
3. **Architecture review** — Finalize tech stack decisions
4. **Sprint planning** — Break Phase 1 into daily tasks
5. **Kickoff** — Start building

---

*Document created: September 4, 2026*
*Author: IT Leader Agent*
*Status: Draft — Pending Review*
