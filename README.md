# Heldy - Patient-Centric Medical Records Platform

**Empowering patients to own their health data, save lives through better healthcare coordination, and transform the global healthcare system from fragmented to connected.**

---

## 🏥 What is Heldy?

Heldy is a **secure, patient-controlled medical records platform** that enables young adults to centralize their health information, instantly share it with healthcare providers, and maintain complete control over their data. 

Every year, approximately **400,000+ preventable deaths occur globally** due to medical errors stemming from incomplete or inaccessible patient histories. Heldy solves this critical problem by putting patients in control of their medical data and enabling seamless healthcare coordination across providers, hospitals, and countries.

### The Problem We Solve

**Healthcare data is fragmented.** Patients' medical records remain scattered across different hospitals, clinics, and providers. This fragmentation causes:

- **Preventable Deaths:** Doctors make decisions without complete patient history
- **Duplicate Tests:** Patients repeat expensive tests at different providers
- **Emergency Delays:** Emergency responders arrive without patient health information
- **Patient Anxiety:** Lack of control over personal health data
- **Healthcare Inefficiency:** $528 billion wasted annually in US healthcare alone

### The Solution

Heldy centralizes all medical records in one secure, patient-controlled platform where users can:

- **Centralize:** Store all medical documents (lab results, prescriptions, imaging, consultation notes) in one secure location
- **Share Instantly:** Generate secure, shareable links to share their complete medical history with any healthcare provider
- **Control:** Maintain complete ownership and control of their data
- **Emergency Alert:** Activate an emergency button that alerts nearby hospitals with their health summary before arrival
- **Track:** Monitor who accesses their data and when
- **Integrate:** Connect with healthcare providers and hospitals for seamless data sharing

---

## 🎯 Target Customer

**Health-conscious young adults (ages 25-40) in urban Nigeria** who:

- Take their health seriously and visit doctors regularly
- Have medical records scattered across multiple providers
- Value privacy, control, and convenience
- Are willing to pay for a solution that puts them in control
- Are tech-savvy and use apps daily
- Want to be prepared for emergencies

**Primary Avatar: "Chioma"**
- 32-year-old Marketing Manager in Lagos
- Earns ₦800K-1.2M/month
- Visits multiple healthcare providers
- Frustrated with fragmented medical records
- Willing to pay ₦3,000-5,000/month for a solution
- Will refer friends and family (network effect)

---

## 💡 Core Features (MVP)

### Feature 1: User Authentication & Account Management
- Sign up with email and password
- Email verification
- Login with email and password
- Password reset via email
- User profile management
- Account deletion

### Feature 2: Document Upload & Storage
- Upload single or multiple documents
- Supported file types: PDF, JPG, PNG, DOCX, TXT
- File size limit: 10MB per file
- Automatic virus scanning
- Encryption at rest (AES-256)
- Document preview

### Feature 3: Document Organization & Categorization
- Pre-defined categories: Lab Results, Prescriptions, Imaging, Consultation Notes, Vaccination Records, Allergies, Medications, Other
- Create custom categories
- Assign documents to categories
- Filter by category
- Search documents

### Feature 4: Document Viewing & Management
- View document preview
- Download document
- Delete document
- Rename document
- View document metadata
- Sort documents by date, name, category, size

### Feature 5: Secure Document Sharing
- Generate shareable link for individual document or all documents
- Set expiration date for link (1 day, 7 days, 30 days, no expiration)
- View-only access (no download, no delete)
- Track share history
- Revoke share link
- Copy link to clipboard
- Email link to healthcare provider
- QR code for easy sharing

### Feature 6: Emergency Button & Alert System
- One-click emergency activation
- Emergency alert sent to nearby hospitals (within 5km radius)
- Emergency alert includes health summary (name, age, blood type, allergies, medications, emergency contact, location)
- Hospitals can accept or decline emergency alert
- User can deactivate emergency mode
- Emergency history log
- Emergency contact notification via SMS/email

### Feature 7: Healthcare Provider Directory
- Search healthcare providers by name, specialty, location
- Filter by type (hospital, clinic, specialist, diagnostic center)
- View provider details, ratings, reviews
- Request to connect with provider
- View connected providers
- Remove provider connection

### Feature 8: User Dashboard
- Welcome message with user name
- Quick stats (total documents, recent documents, connected providers)
- Recent documents list
- Quick action buttons (upload, share, emergency)
- Healthcare provider connections
- Share history
- Account settings link

### Feature 9: User Settings & Preferences
- Change password
- Update profile information
- Set privacy preferences
- Enable/disable notifications
- Set emergency contact
- View account activity log
- Download personal data (GDPR compliance)
- Delete account

### Feature 10: Pricing & Subscription Management
- View pricing plans (Free, Pro, Family)
- Subscribe to plan
- Manage subscription
- View billing history
- Download invoices
- Update payment method
- Cancel subscription

### Feature 11: Email Notifications
- Welcome email
- Verification email
- Password reset email
- Document shared notification
- Provider connection request notification
- Emergency alert notification
- Subscription confirmation email
- Invoice email

### Feature 12: Landing Page & Waiting List
- Hero section with value proposition
- Problem statement
- Solution explanation
- Features overview
- Pricing section
- FAQ section
- Testimonials section
- Waiting list signup form
- Referral incentive section

---

## 💰 Pricing Plans

| Plan | Price | Features |
|------|-------|----------|
| **Free** | Forever Free | 50 documents, basic sharing, community support |
| **Pro** | ₦3,000/month ($7) | Unlimited documents, advanced sharing, emergency button, priority support |
| **Family** | ₦5,000/month ($12) | Unlimited documents for 5 family members, emergency button for all, family dashboard |

**Annual Billing:** 20% discount on all plans

---

## 🏗️ Project Structure

```
heldy/
├── frontend/                    # Next.js Frontend Application
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Landing page
│   │   ├── (auth)/             # Authentication routes
│   │   │   ├── signup/
│   │   │   ├── login/
│   │   │   └── reset-password/
│   │   ├── (dashboard)/        # Dashboard routes (protected)
│   │   │   ├── layout.tsx      # Dashboard layout
│   │   │   ├── page.tsx        # Dashboard home
│   │   │   ├── documents/      # Document management
│   │   │   ├── providers/      # Provider directory
│   │   │   ├── settings/       # User settings
│   │   │   └── pricing/        # Pricing page
│   │   └── shared/             # Shared document view (public)
│   ├── components/
│   │   ├── auth/               # Authentication components
│   │   │   ├── SignupForm.tsx
│   │   │   ├── LoginForm.tsx
│   │   │   └── PasswordResetForm.tsx
│   │   ├── documents/          # Document components
│   │   │   ├── DocumentUpload.tsx
│   │   │   ├── DocumentList.tsx
│   │   │   ├── DocumentPreview.tsx
│   │   │   └── DocumentShare.tsx
│   │   ├── providers/          # Provider components
│   │   │   ├── ProviderSearch.tsx
│   │   │   ├── ProviderDirectory.tsx
│   │   │   └── ProviderConnections.tsx
│   │   ├── emergency/          # Emergency components
│   │   │   ├── EmergencyButton.tsx
│   │   │   ├── EmergencyAlert.tsx
│   │   │   └── EmergencyHistory.tsx
│   │   └── common/             # Common components
│   │       ├── Header.tsx
│   │       ├── Sidebar.tsx
│   │       ├── Footer.tsx
│   │       ├── Modal.tsx
│   │       ├── Button.tsx
│   │       └── Form.tsx
│   ├── hooks/                  # Custom React hooks
│   │   ├── useAuth.ts          # Authentication logic
│   │   ├── useDocuments.ts     # Document management
│   │   ├── useShares.ts        # Share management
│   │   ├── useProviders.ts     # Provider management
│   │   ├── useEmergency.ts     # Emergency management
│   │   ├── useSubscription.ts  # Subscription management
│   │   └── useUser.ts          # User profile
│   ├── context/                # React Context
│   │   ├── AuthContext.tsx     # Authentication context
│   │   └── UserContext.tsx     # User context
│   ├── lib/                    # Utility functions
│   │   ├── supabase.ts         # Supabase client
│   │   ├── api.ts              # API client
│   │   └── utils.ts            # Utility functions
│   ├── styles/                 # Global styles
│   │   └── globals.css         # Tailwind CSS
│   ├── public/                 # Static assets
│   │   ├── images/
│   │   └── icons/
│   ├── .env.local              # Environment variables
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── next.config.js
│   └── README.md
│
├── backend/                     # Backend Infrastructure (Supabase)
│   ├── database/
│   │   ├── schema.sql          # Database schema (13 tables)
│   │   └── migrations/         # Database migrations
│   ├── functions/              # Supabase Edge Functions
│   │   ├── send-email/
│   │   ├── process-payment/
│   │   └── send-emergency-alert/
│   ├── storage/                # Supabase Storage
│   │   └── documents/          # Document storage bucket
│   ├── auth/                   # Supabase Auth
│   │   └── config/
│   └── rls/                    # Row Level Security Policies
│       └── policies.sql
│
├── docs/                        # Documentation
│   ├── API.md                  # API documentation (50+ endpoints)
│   ├── DATABASE.md             # Database schema documentation
│   ├── ARCHITECTURE.md         # Architecture documentation
│   ├── SECURITY.md             # Security & compliance
│   ├── DEPLOYMENT.md           # Deployment guide
│   └── CONTRIBUTING.md         # Contributing guide
│
├── .github/                     # GitHub configuration
│   ├── workflows/              # CI/CD workflows
│   │   ├── test.yml
│   │   ├── deploy.yml
│   │   └── security.yml
│   └── ISSUE_TEMPLATE/
│
├── scripts/                     # Utility scripts
│   ├── setup.sh                # Setup script
│   ├── migrate.sh              # Database migration script
│   └── deploy.sh               # Deployment script
│
├── tests/                       # Tests
│   ├── unit/                   # Unit tests
│   ├── integration/            # Integration tests
│   └── e2e/                    # End-to-end tests
│
├── .env.example                # Environment variables example
├── .gitignore
├── package.json                # Root package.json
├── README.md                   # This file
└── LICENSE
```

---

## 🛠️ Technology Stack

### Frontend
- **Framework:** Next.js 14 (React)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Headless UI + Custom Components
- **State Management:** React Context + Hooks
- **HTTP Client:** Fetch API + Axios
- **Form Handling:** React Hook Form
- **Validation:** Zod
- **Deployment:** Vercel

### Backend
- **Runtime:** Node.js
- **Framework:** Next.js API Routes
- **Database:** Supabase (PostgreSQL)
- **Storage:** Supabase Storage (AWS S3)
- **Authentication:** Supabase Auth
- **Email:** SendGrid
- **Payments:** Stripe
- **Notifications:** Firebase Cloud Messaging

### DevOps
- **Version Control:** GitHub
- **CI/CD:** GitHub Actions
- **Monitoring:** Sentry
- **Analytics:** Mixpanel
- **Error Tracking:** Sentry

---

## 📊 Database Schema

### 13 Core Tables

1. **users** - User accounts and profiles
2. **documents** - Medical documents
3. **document_categories** - Document categories
4. **document_shares** - Shared document links
5. **share_access_logs** - Access tracking
6. **healthcare_providers** - Provider directory
7. **provider_connections** - Patient-provider connections
8. **emergency_alerts** - Emergency activations
9. **emergency_alert_responses** - Hospital responses
10. **subscriptions** - Subscription management
11. **invoices** - Billing invoices
12. **waiting_list** - Pre-launch waiting list
13. **activity_logs** - User activity tracking


---

## 🔐 Security & Compliance

### Data Security
- **Encryption at Rest:** AES-256 for all documents
- **Encryption in Transit:** TLS 1.3 for all communications
- **Password Hashing:** bcrypt with 12 salt rounds
- **JWT Tokens:** HS256 with 24-hour expiration
- **Rate Limiting:** 100 requests per minute per IP
- **CORS:** Whitelist trusted origins only

### Compliance
- **HIPAA:** Health Insurance Portability and Accountability Act
- **GDPR:** General Data Protection Regulation
- **NDPR:** Nigerian Data Protection Regulation

---

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/heldy.git
cd heldy
```

2. **Install dependencies**
```bash
npm install
```

---

## 📈 Project Timeline

| Phase | Duration | Deliverables |
|-------|----------|--------------|
| **Phase 1: Brand & Marketing** | Weeks 1-2 | Logo, landing page, content calendar |
| **Phase 2: Technical Foundation** | Weeks 3-4 | Database, backend, frontend setup |
| **Phase 3: MVP Application** | Weeks 5-8 | 12 core features fully implemented |
| **Phase 4: Security & Compliance** | Week 8 | HIPAA, GDPR, NDPR compliance |
| **Phase 5: Deployment & Launch** | Week 9 | Beta launch to 100-500 users |
| **Phase 6: Growth & Expansion** | Months 2-3 | User acquisition, partnerships |
| **Phase 7: Fundraising & Scaling** | Months 3-6 | Series A funding, team expansion |

---

## 📊 Success Metrics

### User Metrics
- **Month 1:** 500 users, 60% activation rate
- **Month 6:** 5,000 users, 70% activation rate
- **Year 1:** 50,000 users, 75% activation rate

### Business Metrics
- **Month 1:** $1,500 MRR
- **Month 6:** $15,000 MRR
- **Year 1:** $180,000 ARR

### Technical Metrics
- **Uptime:** 99.9%
- **API Response Time:** <300ms
- **Page Load Time:** <2s
- **Error Rate:** <0.1%

---

## 🤝 Contributing

We welcome contributions! Please see `/docs/CONTRIBUTING.md` for guidelines.

### Development Workflow

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

### Code Standards
- Use TypeScript for all code
- Follow ESLint configuration
- Write unit tests for all features
- Maintain >80% code coverage

---

## 🎯 Roadmap

### Q1 2025: MVP Launch
- Complete MVP development
- Deploy to production
- Launch to 100-500 beta users
- Collect user feedback

### Q2 2025: Growth & Partnerships
- Scale to 5,000+ users
- Establish 5-10 hospital partnerships
- Establish 5-10 corporate partnerships
- Launch referral program

### Q3 2025: Series A & Expansion
- Raise Series A funding ($2M-5M)
- Expand to Ghana, Kenya, South Africa
- Scale to 50,000+ users
- Build provider dashboard

### Q4 2025: Scale & International
- Scale to 100,000+ users
- Expand to 5+ African countries
- Launch provider dashboard
- Establish 50+ hospital partnerships

### 2026: Wearable & Blockchain
- Launch Zen wearable bracelet
- Integrate wearable data into app
- Begin blockchain integration
- Scale to 1M+ users globally

---

## 💼 Business Model

### Revenue Streams

**Freemium Subscription (80% of revenue)**
- Free: Forever free with 50 documents
- Pro: ₦3,000/month with unlimited documents and emergency button
- Family: ₦5,000/month for 5 family members

**Healthcare Provider Partnerships (15% of revenue)**
- Provider dashboard: ₦10,000-50,000/month
- Hospital integration: ₦50,000-500,000/month

**Corporate & Insurance (5% of revenue)**
- Corporate licenses: ₦5,000-20,000 per employee per year
- Insurance integration: Revenue share on claims processed

### Financial Projections

| Metric | Year 1 | Year 2 | Year 3 | Year 5 |
|--------|--------|--------|--------|--------|
| **Users** | 50K | 300K | 1M | 5M+ |
| **Paid Users** | 5K | 50K | 200K | 1M+ |
| **MRR** | $15K | $150K | $600K | $3M+ |
| **ARR** | $180K | $1.8M | $7.2M | $36M+ |

---

## 👥 Team

**Founder:** [Your Name]
- [Your background and expertise]
- [Your motivation for building Heldy]

**We're hiring!** If you're interested in joining the Heldy team, please reach out to [contact@heldy.app](mailto:contact@heldy.app).

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🚀 Let's Build the Future of Healthcare

Heldy is on a mission to transform healthcare data management and save lives. Join us in building the future of patient-controlled health data.

**The world needs better healthcare data management. Let's build it together.**

---

**Last Updated:** February 2025  
**Status:** Pre-Launch (MVP Development)  
**Version:** 1.0
