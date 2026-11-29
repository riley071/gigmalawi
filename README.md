# 🇲🇼 GigMalawi – Service & Freelance Marketplace

**Find someone to get the job done.**

GigMalawi is a Malawi-focused digital marketplace connecting people who need skilled services with trusted service providers. Whether you need a tutor, designer, developer, consultant, photographer, technician, or any other skilled professional, GigMalawi makes it easy to find, evaluate, hire, and review service providers across Malawi.

The platform is built on a full-stack architecture supporting job/request posting, proposal management, contracts, secure messaging, service provider verification, and ratings & reviews to build trust between clients and service providers.

---

## 🚀 Features

### Core Marketplace

- User authentication with JWT
- Role-based access (Client, Service Provider, Admin)
- Service category & service management system
- Job/request posting and browsing with advanced search/filtering
- Search by service, category, location, price, rating, availability
- Proposal/offer submission and management
- Automatic contract creation on proposal acceptance
- Real-time messaging between clients and service providers

### Service Provider Features

- Professional provider profiles with bio, skills, services offered
- Multi-service selection (providers can offer multiple services)
- Portfolio management
- Pricing & availability settings
- Location & service area management (online, in-person, or both)
- Verification status display
- Ratings & reviews display

### Trust & Quality

- Service provider verification workflow (identity, CV, portfolio, professional info)
- Ratings and reviews system (post-completion)
- Completed job tracking
- Provider response time metrics
- Verification badges for trusted providers

### Admin Dashboard

- User, service provider, and job management
- Service category and service administration
- Verification request review and approval
- Contract and proposal oversight
- Reporting and platform moderation

---

## � Service Categories

GigMalawi supports a diverse range of service categories:

- **🎓 Education & Tutoring** – Private tutors, exam prep, academic writing, thesis consultants
- **💼 Business & Professional Services** – Consultants, accountants, career coaches, business plan writers
- **💻 Digital & Technology** – Web developers, app developers, designers, SEO specialists, IT support
- **🎨 Creative** – Photographers, videographers, graphic designers, illustrators, animators
- **📱 Social Media & Content** – Social media managers, content creators, copywriters, UGC creators
- **🎉 Events** – Event photographers, DJs, planners, decorators, makeup artists
- **✍️ Writing & Language** – Writers, proofreaders, editors, translators, CV writers
- **📊 Business Tasks** – Data entry, Excel specialists, virtual assistants, bookkeeping

---

## �🛠️ Tech Stack

**Frontend**

- Next.js (React)
- Tailwind CSS

**Backend**

- Node.js
- Express.js
- JWT Authentication

**Database**

- PostgreSQL (Supabase)
- Prisma ORM

---

## 📂 Project Structure

```
gigmalawi/
├── client/   → Next.js frontend
└── server/   → Express backend
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/gigmalawi.git
cd gigmalawi
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file in `server/`:

```
PORT=5000
DATABASE_URL=your_postgres_url
JWT_SECRET=your_secret
```

Push the schema and start the server:

```bash
npx prisma db push
npm run dev
```

### 3. Frontend setup

```bash
cd client
npm install
npm run dev
```

---

## 🔑 User Roles

| Role                 | Capabilities                                                                                                                                                                        |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Client**           | Post service requests, browse providers, view profiles & reviews, submit job requests, hire providers, manage contracts, leave reviews                                              |
| **Service Provider** | Build professional profile, select services offered, set pricing & availability, browse requests, submit proposals/offers, track active jobs, request verification, receive reviews |
| **Admin**            | Manage users & service providers, manage service categories & individual services, review verification requests, moderate platform, handle reports, manage contracts                |

---

## 📋 Product Principles

GigMalawi is designed around these core principles:

1. **Service-Focused, Not Project-Only** – The platform supports both lightweight service requests ("I need a tutor for my daughter") and larger professional projects ("I need a website built"). Services feel easy and quick.

2. **Trust-First** – Verification, ratings, reviews, and provider profiles are central to building trust. Every provider's credibility is transparent.

3. **Malawi-Focused** – Location is important. Providers indicate whether they work online, in-person, or both. Clients can filter by location and service area.

4. **Simple & Accessible** – Designed for non-technical users. The core flow is: **Search → Find → Contact → Hire → Complete → Review**

5. **Preserve Existing Functionality** – The platform reuses proven working features (authentication, messaging, contracts, proposals) while adding service-based discovery and provider profiles.

---

## 🔐 Authentication

All protected routes require a bearer token:

```
Authorization: Bearer <token>
```

---

## 📡 API Overview

Base URL: `http://localhost:5000/api`

**Auth**

- `POST /auth/register`
- `POST /auth/login`

**Users**

- `GET /users/profile`

**Jobs**

- `GET /jobs`
- `POST /jobs`
- `GET /jobs/my-jobs`

**Proposals**

- `POST /proposals`
- `GET /proposals`

**Contracts**

- `GET /contracts`

**Freelancer Profile**

- `GET /freelancer-profile/me`
- `PUT /freelancer-profile/me`
- `POST /freelancer-profile/me/submit-verification`

**Admin**

- `GET /admin/users`
- `PUT /admin/users/:id/status`
- `GET /admin/verifications/pending`
- `PUT /admin/verifications/:id/approve`

---

## 🗄️ Core Data Model

- **User** — id, fullName, email, passwordHash, role, status, location
- **ProviderProfile** — userId, bio, headline, location, onlineWork, inPersonWork, hourlyRate, startingPrice, verificationStatus, ratings
- **Category** — name, description, icon (e.g., "Education & Tutoring", "Digital & Technology")
- **Service** — categoryId, name, description (e.g., "Mathematics Tutor", "Web Developer")
- **ProviderService** — providerId, serviceId, pricing
- **Job** — clientId, title, description, serviceId, categoryId, location, budget, status
- **Proposal** — jobId, providerId, bidAmount, status
- **Contract** — clientId, providerId, jobId, amount, status
- **Review** — contractId, clientId, providerId, rating, comment
- **PortfolioItem** — providerId, title, description, url, imageUrl
- **Location** — name (e.g., "Blantyre", "Lilongwe", "Mzuzu")

---

## 🛡️ Security

- JWT-based authentication
- Password hashing with bcrypt
- Role-based authorization
- Protected API routes

---

## 🧠 Roadmap

**Phase 1 – Service Marketplace Foundation**

- ✅ Service categories & services management system
- ✅ Service provider profile enhancements
- ✅ Provider service selection (Category → Services)
- ✅ Location & service area support (online/in-person)
- ✅ Ratings & reviews system
- ✅ Search & filtering by service, location, price, rating

**Phase 2 – Trust & Quality**

- Identity & CV verification workflow
- Portfolio verification
- Provider response time & reliability metrics
- Verification badges on provider profiles
- Reporting & dispute resolution

**Phase 3 – Payment & Integration**

- Mobile money payment integration (Airtel Money, TNM Mpamba)
- Escrow-based payments
- Earnings tracking for providers

**Phase 4 – Growth & Engagement**

- Real-time chat via WebSockets
- File uploads for portfolios, verification documents
- In-app and email notifications
- AI-assisted service matching
- Progressive Web App (PWA) support for offline/low-bandwidth use
- Mobile app (iOS/Android)

---

## 🔧 Development Approach

This project is being refactored from a traditional freelancing platform into a Malawi-focused service marketplace. The approach prioritizes:

1. **Preserve Existing Functionality** – Reuse working features (authentication, messaging, contracts, proposals)
2. **Add Service-Based Discovery** – Implement categories, services, and provider-service relationships
3. **Enhance Provider Profiles** – Expand profiles to include services, location, online/in-person availability
4. **Improve Search & Discovery** – Add filters for service, location, price, rating
5. **Add Trust Features** – Implement reviews, ratings, and verification

See the [DEVELOPMENT_STRATEGY.md](./DEVELOPMENT_STRATEGY.md) file for detailed refactoring strategy and implementation phases.
