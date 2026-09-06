# Heldy API Contract v1.0

## Base URL
```
Development: http://localhost:4000/api
Production:  https://api.heldy.com/api
```

## Authentication
All endpoints except public ones require:
```
Authorization: Bearer <JWT_TOKEN>
```

## Response Envelope
All responses follow this format:
```json
{
  "success": true,
  "data": {},
  "error": null,
  "meta": { "total": 0, "page": 1, "limit": 20 }
}
```

Errors:
```json
{
  "success": false,
  "data": null,
  "error": { "code": "VALIDATION_ERROR", "message": "Email is required", "details": {} }
}
```

## Error Codes
| Code | HTTP | Meaning |
|------|------|---------|
| `UNAUTHORIZED` | 401 | Missing/invalid token |
| `FORBIDDEN` | 403 | Authenticated but no permission |
| `NOT_FOUND` | 404 | Resource doesn't exist |
| `VALIDATION_ERROR` | 422 | Input validation failed |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |
| `CONFLICT` | 409 | Resource already exists |

---

## 1. Auth

### POST /auth/signup
Create a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "StrongPass123",
  "first_name": "Ada",
  "last_name": "Okafor",
  "phone": "+2348012345678"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "token": "jwt-token",
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "first_name": "Ada",
      "last_name": "Okafor",
      "phone": "+2348012345678",
      "subscription_tier": "free",
      "email_verified": false
    }
  }
}
```

**Validation:** email valid format, password ≥8 chars with uppercase+lowercase+number, phone optional +234 format.

### POST /auth/login
**Request:**
```json
{ "email": "user@example.com", "password": "StrongPass123" }
```
**Response (200):** Same as signup response.

### POST /auth/logout
**Request:** Auth header only.
**Response (200):** `{ "success": true, "data": null }`

### POST /auth/forgot-password
**Request:**
```json
{ "email": "user@example.com" }
```
**Response (200):** Always returns success (don't reveal if email exists).

### POST /auth/reset-password
**Request:**
```json
{ "token": "reset-token", "password": "NewPass123" }
```
**Response (200):** `{ "success": true, "data": null }`

### POST /auth/refresh
**Request:** Auth header with refresh token.
**Response (200):** New access token + user.

---

## 2. Users

### GET /users/me
Get current user profile.
**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "first_name": "Ada",
    "last_name": "Okafor",
    "phone": "+2348012345678",
    "age": 30,
    "gender": "female",
    "blood_type": "O+",
    "emergency_contact_name": "Chidi Okafor",
    "emergency_contact_phone": "+2348098765432",
    "profile_picture_url": "https://...",
    "subscription_tier": "free",
    "email_verified": true,
    "created_at": "2026-01-01T00:00:00Z"
  }
}
```

### PUT /users/me
Update profile. Partial updates allowed.
**Request:**
```json
{
  "first_name": "Ada",
  "last_name": "Okafor",
  "phone": "+2348012345678",
  "age": 31,
  "gender": "female",
  "blood_type": "O+",
  "emergency_contact_name": "Chidi Okafor",
  "emergency_contact_phone": "+2348098765432"
}
```
**Response (200):** Updated user object.

### DELETE /users/me
Soft-delete account.
**Response (200):** `{ "success": true, "data": null }`

### PUT /users/me/password
Change password.
**Request:**
```json
{ "current_password": "OldPass123", "new_password": "NewPass123" }
```
**Response (200):** `{ "success": true, "data": null }`

---

## 3. Documents

### GET /documents
List user's documents with filters.

**Query params:**
- `categoryId` — filter by category
- `providerId` — filter by provider
- `q` — search by filename
- `sortBy` — `upload_date` (default) | `document_date` | `file_name`
- `order` — `asc` | `desc` (default)
- `page` — page number (default 1)
- `limit` — page size (default 20, max 100)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "file_name": "Blood Test Feb 2026.pdf",
      "file_size": 245760,
      "file_type": "application/pdf",
      "file_url": "https://storage.heldy.com/documents/uuid.pdf",
      "category": { "id": "uuid", "category_name": "Lab Results" },
      "provider": { "id": "uuid", "provider_name": "City Lab" },
      "document_date": "2026-02-01",
      "notes": "Cholesterol slightly elevated",
      "upload_date": "2026-02-05T10:00:00Z",
      "is_deleted": false
    }
  ],
  "meta": { "total": 42, "page": 1, "limit": 20 }
}
```

### POST /documents
Upload a new document. Multipart form-data.

**Form fields:**
- `file` — the file (required, max 10MB, types: pdf/jpg/png/docx/txt)
- `title` — display name (required)
- `categoryId` — category UUID (optional)
- `providerId` — provider UUID (optional)
- `documentDate` — YYYY-MM-DD (optional, defaults to today)
- `notes` — text notes (optional)

**Response (201):** Created document object.

### GET /documents/:id
Get single document.
**Response (200):** Document object.

### PUT /documents/:id
Update document metadata.
**Request:**
```json
{
  "file_name": "New Name.pdf",
  "category_id": "uuid",
  "provider_id": "uuid",
  "document_date": "2026-02-01",
  "notes": "Updated notes"
}
```
**Response (200):** Updated document.

### DELETE /documents/:id
Soft-delete document.
**Response (200):** `{ "success": true, "data": null }`

### GET /documents/:id/download
Download original file.
**Response (200):** File stream with `Content-Type` and `Content-Disposition`.

---

## 4. Categories

### GET /categories
List user's categories.
**Response (200):**
```json
{
  "success": true,
  "data": [
    { "id": "uuid", "category_name": "Lab Results", "is_custom": false, "document_count": 12 }
  ]
}
```

### POST /categories
**Request:**
```json
{ "category_name": "X-Ray Reports" }
```
**Response (201):** Created category.

### PUT /categories/:id
**Request:**
```json
{ "category_name": "Imaging Reports" }
```
**Response (200):** Updated category.

### DELETE /categories/:id
Delete category. Documents in it become uncategorized.
**Response (200):** `{ "success": true, "data": null }`

---

## 5. Shares

### GET /shares
List user's active shares.
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "share_token": "abc123...",
      "share_url": "https://heldy.com/shared/abc123...",
      "share_type": "individual",
      "document": { "id": "uuid", "file_name": "Blood Test.pdf" },
      "expiration_date": "2026-03-01T00:00:00Z",
      "access_count": 3,
      "is_active": true,
      "created_at": "2026-02-05T10:00:00Z"
    }
  ]
}
```

### POST /shares
Create a share link.
**Request:**
```json
{
  "document_id": "uuid",
  "share_type": "individual",
  "expiration_days": 7,
  "shared_with_email": "doctor@clinic.com"
}
```
**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "share_token": "abc123...",
    "share_url": "https://heldy.com/shared/abc123...",
    "expiration_date": "2026-03-01T00:00:00Z"
  }
}
```

### DELETE /shares/:id
Revoke a share.
**Response (200):** `{ "success": true, "data": null }`

### GET /shared/:token
Public endpoint — view shared document (no auth).
**Response (200):**
```json
{
  "success": true,
  "data": {
    "document": {
      "id": "uuid",
      "file_name": "Blood Test.pdf",
      "file_url": "https://storage.heldy.com/documents/uuid.pdf",
      "file_type": "application/pdf"
    },
    "shared_by": "Ada Okafor",
    "expiration_date": "2026-03-01T00:00:00Z"
  }
}
```

---

## 6. Providers

### GET /providers
Search providers.
**Query params:**
- `q` — search by name/specialty
- `type` — `hospital` | `clinic` | `specialist` | `diagnostic_center`
- `city` — filter by city
- `page`, `limit`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "provider_name": "City General Hospital",
      "provider_type": "hospital",
      "specialty": "General",
      "address": "12 Broad Street",
      "city": "Lagos",
      "state": "Lagos",
      "phone": "+2348012345678",
      "email": "info@cityhospital.com",
      "website": "https://cityhospital.com",
      "rating": 4.8,
      "review_count": 324,
      "is_connected": false
    }
  ],
  "meta": { "total": 150, "page": 1, "limit": 20 }
}
```

### GET /providers/:id
Get provider details.
**Response (200):** Provider object + connection status.

### POST /providers/:id/connect
Request connection to provider.
**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "provider_id": "uuid",
    "connection_status": "pending",
    "requested_at": "2026-02-05T10:00:00Z"
  }
}
```

### GET /connections
List user's provider connections.
**Response (200):** Array of connection objects.

### PUT /connections/:id
Update connection status.
**Request:**
```json
{ "connection_status": "accepted" }
```
**Response (200):** Updated connection.

### DELETE /connections/:id
Disconnect from provider.
**Response (200):** `{ "success": true, "data": null }`

---

## 7. Emergency

### POST /emergency/alert
Create an SOS alert.
**Request:**
```json
{
  "latitude": 6.5244,
  "longitude": 3.3792
}
```
**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "alert_status": "active",
    "created_at": "2026-02-05T10:00:00Z",
    "notified_providers": 5
  }
}
```

### DELETE /emergency/alert/:id
Cancel/deactivate an alert.
**Response (200):** `{ "success": true, "data": null }`

### GET /emergency/contacts
List user's emergency contacts.
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Chidi Okafor",
      "phone": "+2348098765432",
      "relationship": "family",
      "is_primary": true
    }
  ]
}
```

### POST /emergency/contacts
**Request:**
```json
{
  "name": "Chidi Okafor",
  "phone": "+2348098765432",
  "relationship": "family",
  "is_primary": false
}
```
**Response (201):** Created contact.

### PUT /emergency/contacts/:id
Update contact.
**Response (200):** Updated contact.

### DELETE /emergency/contacts/:id
Delete contact.
**Response (200):** `{ "success": true, "data": null }`

---

## 8. Chat

### GET /chat/conversations
List user's conversations.
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "provider": { "id": "uuid", "provider_name": "Dr. Sarah Johnson", "specialty": "Cardiologist" },
      "last_message": "Your results are ready",
      "last_message_at": "2026-02-05T10:00:00Z",
      "unread_count": 2
    }
  ]
}
```

### GET /chat/:conversationId/messages
Get messages in a conversation.
**Query params:** `page`, `limit` (default 50)
**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "sender_id": "uuid",
      "sender_type": "user",
      "message": "Hello doctor",
      "created_at": "2026-02-05T10:00:00Z",
      "is_read": true
    }
  ],
  "meta": { "total": 120, "page": 1, "limit": 50 }
}
```

### POST /chat/:conversationId/messages
Send a message.
**Request:**
```json
{ "message": "Hello doctor" }
```
**Response (201):** Created message.

### POST /chat/conversations
Start a new conversation with a provider.
**Request:**
```json
{ "provider_id": "uuid" }
```
**Response (201):** Created conversation.

---

## 9. Subscription (Phase 5)

### GET /subscription
Get current subscription status.
**Response (200):**
```json
{
  "success": true,
  "data": {
    "tier": "free",
    "status": "active",
    "current_period_end": null,
    "plan_limits": {
      "max_documents": 50,
      "max_storage_mb": 100,
      "can_share": true,
      "can_emergency": false
    }
  }
}
```

### POST /subscription/checkout
Create Stripe checkout session.
**Request:**
```json
{ "plan": "pro" }
```
**Response (201):**
```json
{
  "success": true,
  "data": { "checkout_url": "https://checkout.stripe.com/..." }
}
```

### POST /subscription/cancel
Cancel subscription.
**Response (200):** `{ "success": true, "data": null }`

### POST /webhooks/stripe
Stripe webhook endpoint (no auth, verify signature).
**Response (200):** `{ "success": true, "data": null }`

---

## Rate Limiting

| Endpoint | Limit |
|----------|-------|
| `/auth/login` | 5 per 15 min per email |
| `/auth/signup` | 10 per hour per IP |
| `/auth/forgot-password` | 3 per hour per email |
| All authenticated | 100 per minute per user |
| `/shared/:token` | 30 per minute per IP |

---

## File Upload Rules

- Max size: 10MB per file
- Allowed types: `application/pdf`, `image/jpeg`, `image/png`, `application/msword`, `text/plain`
- Storage: Supabase Storage bucket `documents` with path `{userId}/{uuid}.{ext}`
- Files are private (not public URL) — served via authenticated download endpoint
- Share links use a separate public bucket `shared` with short-lived signed URLs

---

## WebSocket Events (Phase 4)

### Client → Server
- `chat:send` — `{ conversationId, message }`
- `emergency:create` — `{ latitude, longitude }`
- `emergency:cancel` — `{ alertId }`

### Server → Client
- `chat:message` — new message received
- `chat:read` — message read receipt
- `emergency:notify` — new emergency alert for providers
- `emergency:status` — alert status change
- `notification:new` — general notification

---

*Contract version: 1.0*
*Last updated: September 4, 2026*