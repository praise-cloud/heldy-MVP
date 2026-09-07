# Chat Component Spec

## Overview

Chat enables patient-provider communication. Conversation list + message thread with standard chat UI patterns.

## Conversation List

### Layout

```
┌──────────────────────────────────────────┐
│  Chats                     [🔍]         │
├──────────────────────────────────────────┤
│                                          │
│  [Avatar]  Dr. Adebayo          2:30 PM  │
│            Your lab results look...  ●   │  Unread dot
│                                          │
│  [Avatar]  Dr. Bello            Yesterday │
│            See you at 3pm tomorrow       │
│                                          │
│  [Avatar]  Pharmacy Plus       Jan 12    │
│            Your prescription is ready    │
│                                          │
│  [Avatar]  Labcorp             Jan 10    │
│            Results are available...      │
│                                          │
└──────────────────────────────────────────┘
```

### List Item Specs

- **Height:** 72px
- **Padding:** 12px 16px
- **Border-bottom:** 1px solid `#1A1A1A`
- **Avatar:** 48px circle
- **Name:** `body-lg`, 600 weight, `#FFFFFF`
- **Last message:** `body-md`, `#666666`, truncate 1 line
- **Timestamp:** `body-sm`, `#666666`, top-right
- **Unread indicator:** 8px circle, `#00D4AA`, right side

### States

| State | Change |
|-------|--------|
| Default | As above |
| Hover | Background `rgba(255,255,255,0.03)` |
| Active/Selected | Background `rgba(0,212,170,0.05)`, left border teal |
| Unread | Name bold, message `#A0A0A0`, green dot |

## Chat Screen

### Layout

```
┌──────────────────────────────────────────┐
│  [←]  [Avatar] Dr. Adebayo      [⋯]    │  Header
├──────────────────────────────────────────┤
│                                          │
│           Today, 2:30 PM                 │  Date separator
│                                          │
│  ┌──────────────────────────────┐        │
│  │ Hi Dr. Adebayo, I got my    │        │  Received bubble
│  │ lab results back.           │        │  bg: #1A1A1A
│  └──────────────────────────────┘        │
│                                          │
│              ┌────────────────────────┐  │
│              │ Great! Let me review   │  │  Sent bubble
│              │ them. Can you come in  │  │  bg: #00D4AA
│              │ on Thursday?           │  │
│              └────────────────────────┘  │
│                                          │
│  ┌──────────────────────────────┐        │
│  │ Sure, Thursday works for me. │        │  Received
│  └──────────────────────────────┘        │
│                                          │
│              ┌────────────────────────┐  │
│              │ See you at 10 AM then. │  │  Sent
│              │ I'll send the address. │  │
│              └────────────────────────┘  │
│                                          │
├──────────────────────────────────────────┤
│  [📎]  [Type a message...     ]  [ ➤ ]  │  Input bar
└──────────────────────────────────────────┘
```

### Header

- **Height:** 56px
- **Background:** `#0A0A0A`
- **Back button:** Ghost icon, 24px
- **Avatar:** 36px circle
- **Name:** `heading-sm`, 600 weight
- **Status:** `body-sm`, `#10B981` "Online" or `#666666` "Last seen 2h ago"
- **Menu:** Ghost icon (three dots)

### Message Bubbles

#### Received (Left)

- **Background:** `#1A1A1A`
- **Text:** `#FFFFFF`
- **Border-radius:** 16px (top-left 4px)
- **Padding:** 12px 16px
- **Max-width:** 70% of chat area
- **Time:** `body-sm`, `#666666`, below bubble, left-aligned

#### Sent (Right)

- **Background:** `#00D4AA`
- **Text:** `#0A0A0A`
- **Border-radius:** 16px (top-right 4px)
- **Padding:** 12px 16px
- **Max-width:** 70% of chat area
- **Time:** `body-sm`, `rgba(10,10,10,0.6)`, below bubble, right-aligned
- **Read receipt:** Double checkmark, `#0A0A0A` opacity 0.6

### Date Separator

- **Text:** `body-sm`, `#666666`, centered
- **Background:** Same as chat bg
- **Padding:** 16px 0
- **Separator lines:** 1px `#222222` on each side of text

### Typing Indicator

- **Bubble:** Same as received, 3 dots animating
- **Text:** "Dr. Adebayo is typing..."
- **Animation:** Dots bounce, 1.4s loop

### Input Bar

- **Height:** 56px (auto-expand for multi-line, max 120px)
- **Background:** `#111111`
- **Border-top:** 1px solid `#1A1A1A`
- **Padding:** 8px 12px
- **Attachment button:** Ghost icon, left side
- **Text field:** Transparent bg, no border, `#FFFFFF` text
- **Send button:** Circular, 40px, `#00D4AA` bg, dark icon
- **Send button disabled:** `#333333` bg when no text

### Input States

| State | Change |
|-------|--------|
| Default | As above |
| Focused | Border `#00D4AA` at top of input bar |
| Multi-line | Input expands, send button stays bottom-right |
| Sending | Spinner replaces send button |
| Error | Red border at top, toast "Failed to send" |

## Empty State (No Conversations)

```
┌──────────────────────────────────────────┐
│  Chats                                   │
├──────────────────────────────────────────┤
│                                          │
│         💬 (64px icon)                    │
│                                          │
│    No conversations yet                  │
│                                          │
│    Connect with a healthcare provider    │
│    to start chatting.                    │
│                                          │
│    [Find Providers]                      │
│                                          │
└──────────────────────────────────────────┘
```

## File Sharing in Chat

- **Attachment button:** Opens file picker
- **Supported:** Images, PDFs, documents
- **Image preview:** Inline thumbnail, 200px max width, click to expand
- **Document:** File card with icon, name, size, download button
- **Max file size:** 20MB

## Accessibility

- Conversation list: `role="list"`, items `role="listitem"`
- Chat area: `role="log"`, `aria-live="polite"` (announces new messages)
- Message bubbles: `role="article"`, `aria-label="Dr. Adebayo said: Hi..."`
- Sent messages: `aria-label="You said: Great!..."`
- Input: `aria-label="Type a message"`
- Send button: `aria-label="Send message"`
- Typing indicator: `aria-live="polite"`, "Dr. Adebayo is typing"
- Read receipts: `aria-label="Read"` (double check) or `aria-label="Delivered"` (single check)
- Keyboard: Enter sends, Shift+Enter new line
