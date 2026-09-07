# Share Flow Spec

## Overview

Share flow covers creating share links, generating QR codes, and viewing shared documents (public viewer).

## Share Modal

### Layout

```
┌──────────────────────────────────────────┐
│  Share "Lab Results - Jan 2025"   [X]   │
├──────────────────────────────────────────┤
│                                          │
│  🔗 Share Link                           │
│  ┌──────────────────────────┐ [Copy]     │
│  │ https://heldy.app/s/a3F  │            │
│  └──────────────────────────┘            │
│  Link copied! ✓ (toast, 2s)              │
│                                          │
│  ⏱️ Expires in                           │
│  [24 hours ▾]                             │
│  Options: 24h, 48h, 7 days, 30 days     │
│                                          │
│  👤 Share with specific person (optional) │
│  ┌──────────────────────────┐            │
│  │ Email or phone number    │            │
│  └──────────────────────────┘            │
│                                          │
│  📱 QR Code                              │
│  ┌──────────────┐  ┌──────────────┐      │
│  │              │  │  [Download   │      │
│  │   [QR Code]  │  │   QR Code]   │      │
│  │    160x160   │  │              │      │
│  │              │  └──────────────┘      │
│  └──────────────┘                        │
│                                          │
├──────────────────────────────────────────┤
│  [Cancel]              [Create Link]     │
└──────────────────────────────────────────┘
```

### Share Link Input

- **Read-only** text input
- **Background:** `#111111`
- **Border:** 1px solid `#222222`
- **Value:** Truncated URL with ellipsis
- **Copy button:** Ghost button with clipboard icon, right-aligned
- **On copy:** Button text changes to "Copied ✓" (2s), toast notification

### Expiry Select

- **Default:** 7 days
- **Options:** 24 hours, 48 hours, 7 days, 30 days
- **Warning:** If < 24 hours selected, show yellow warning "Short expiry — recipient may not have time to view"

### QR Code

- **Size:** 160x160px
- **Background:** White (for scan contrast)
- **Border:** 8px white padding
- **Download:** PNG format, includes Heldy logo in center

## Share Link Viewer (Public)

### Layout

```
┌──────────────────────────────────────────┐
│  [Heldy Logo]                            │
├──────────────────────────────────────────┤
│                                          │
│  ┌────────────────────────────────────┐  │
│  │                                    │  │
│  │     [Document Preview]             │  │
│  │     (PDF viewer or image)          │  │
│  │                                    │  │
│  └────────────────────────────────────┘  │
│                                          │
│  📄 Lab Results - January 2025           │
│  Shared by John Doe                      │
│  Expires in 3 days                       │
│                                          │
│  [📥 Download Document]                  │
│  (Primary button, full width)            │
│                                          │
│  ─────────────────────────               │
│  Powered by Heldy                        │
│  Your health. Your vault. Your control.  │
└──────────────────────────────────────────┘
```

### Specs

- **Background:** `#0A0A0A`
- **Max-width:** 640px, centered
- **Padding:** 32px 24px
- **No auth required** — public page
- **Preview:** Same as document detail (PDF/image viewer)
- **Download button:** Primary gradient, full width

### States

| State | Appearance |
|-------|------------|
| Valid | Preview + download available |
| Expired | "This link has expired" message, no download |
| Revoked | "This link is no longer available" message |
| Not found | "Document not found" message |

### Expired/Revoked Layout

```
┌──────────────────────────────────────────┐
│  [Heldy Logo]                            │
├──────────────────────────────────────────┤
│                                          │
│         ⏰ (64px icon)                    │
│                                          │
│    This link has expired                 │
│    Ask the sender for a new link.        │
│                                          │
│    [Go to Heldy]                         │
│                                          │
└──────────────────────────────────────────┘
```

## Share Management (In Document Detail)

### Active Shares List

```
Active Shares
┌──────────────────────────────────────────┐
│  👤 Dr. Adebayo                          │
│     Expires in 3 days                    │
│     Created Jan 12, 2025                 │
│                          [Revoke]        │
├──────────────────────────────────────────┤
│  🔗 Public link                          │
│     Expires in 5 days                    │
│     Viewed 12 times                      │
│                          [Revoke]        │
└──────────────────────────────────────────┘
```

### Revoke Confirmation

- Confirmation dialog: "Revoke this share link?"
- Warning: "Anyone with this link will no longer have access"
- Actions: Cancel (ghost) + Revoke (danger)

## Copy to Clipboard

- Use `navigator.clipboard.writeText()` (web)
- Use `Clipboard.setData()` (Flutter)
- Fallback: Select input + `document.execCommand('copy')`
- Toast: "Link copied to clipboard" (success, 2s)

## Accessibility

- Share modal: Same as modal spec
- Copy button: `aria-label="Copy share link"`
- QR code: `aria-label="QR code for share link"`
- Public viewer: `lang="en"`, skip-to-content, semantic headings
- Download button: `aria-label="Download Lab Results - January 2025"`
- Expired state: `role="alert"` for expired/revoked messages

## Security Notes

- Share tokens are single-use for download (prevent re-sharing)
- Rate limit: 10 downloads per share token per hour
- Audit log: All share views logged with IP, timestamp, user agent
- Medical documents: Always require explicit user action to share (no auto-sharing)
