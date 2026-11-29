# GigMalawi – Development Strategy

**Last Updated:** August 2026

This document outlines the comprehensive refactoring strategy for transforming GigMalawi from a traditional freelancing platform into a **Malawi-focused service & freelance marketplace**.

---

## Overview

GigMalawi has approximately 80% of its core functionality already built. Rather than rebuilding from scratch, we **modify, extend, and refactor** the existing codebase to pivot toward a service-based marketplace model.

**Core Principle:** Preserve existing working features while repositioning the system around service-based gigs.

---

## Product Vision

### The Problem

Traditional "freelance platforms" don't capture the full spectrum of skilled work people in Malawi need — from tutoring to consultancy to photography to everyday services.

### The Solution

GigMalawi becomes a **digital marketplace for skills and services** where:

> "A Malawian can come and say 'I need someone who can help me' — whether that's a tutor, consultant, designer, developer, photographer, technician, or any other skilled service provider."

### Core Tagline

**"Find someone to get the job done."**

**Supporting text:** Find trusted tutors, consultants, designers, developers, photographers, technicians and other skilled professionals across Malawi.

---

## Key Differences from Upwork-Style Platforms

| Aspect             | Traditional Freelance        | GigMalawi                                   |
| ------------------ | ---------------------------- | ------------------------------------------- |
| Primary use case   | Large projects               | Both projects AND quick services            |
| Positioning        | "Hire a freelancer"          | "Find a service provider"                   |
| User role          | "Freelancer"                 | "Service Provider"                          |
| Service discovery  | Post project → wait for bids | Browse providers OR post request            |
| Request creation   | Complex project form         | Simple service request                      |
| Location relevance | Global                       | Malawi-focused (Blantyre, Lilongwe, etc.)   |
| Service types      | "Job categories"             | Service categories → specific services      |
| Trust indicators   | Freelancer portfolio/rating  | Provider verification, reviews, credentials |
| Terminology        | Projects, Contracts          | Jobs/Requests, Offers, Contracts            |

---

## Phase 1: Service Infrastructure

### 1.1 Database Schema Enhancements

Keep the existing models. Add new models:

```
Category (new)
├── name: String (e.g., "Education & Tutoring")
├── description: String
├── icon: String (optional)

Service (new)
├── categoryId: FK to Category
├── name: String (e.g., "Mathematics Tutor")
├── description: String

ProviderService (new) — Junction table
├── providerId: FK to User/ProviderProfile
├── serviceId: FK to Service
├── pricing: Decimal (optional override)

Location (new or use enum)
├── name: String (e.g., "Blantyre", "Lilongwe")
```

**Modify existing models:**

- **User** — add `location` field
- **FreelancerProfile** → rename to **ProviderProfile** (or keep both for backward compatibility)
  - Add `onlineWork: Boolean`
  - Add `inPersonWork: Boolean`
  - Add `serviceArea: String` (which location they serve)
  - Keep `hourlyRate`, `startingPrice`, `skills`, `portfolio`

- **Job** — add optional `serviceId` field to link to a specific service

- **Review** (new or if missing)
  - `contractId: FK`
  - `providerId: FK`
  - `clientId: FK`
  - `rating: Int (1-5)`
  - `comment: String`
  - `createdAt: DateTime`

### 1.2 Service Categories

Create these service categories in the database:

1. **🎓 Education & Tutoring**
   - Private Tutor
   - Mathematics Tutor
   - English Tutor
   - Science Tutor
   - Computer/ICT Tutor
   - University Subject Tutor
   - Exam Preparation Tutor
   - Assignment Guidance
   - Academic Writing Support
   - Research Assistant
   - Thesis/Dissertation Consultant
   - Music Teacher
   - Language Teacher

2. **💼 Business & Professional Services**
   - Business Consultant
   - Marketing Consultant
   - Financial Consultant
   - HR Consultant
   - Business Plan Writer
   - Accountant / Bookkeeper
   - Tax Consultant
   - Career Consultant
   - CV / Resume Writer
   - Interview Coach
   - Research Consultant
   - Project Consultant
   - Administrative Assistant
   - Virtual Assistant

3. **💻 Digital & Technology**
   - Website Developer
   - WordPress Developer
   - Mobile App Developer
   - Software Developer
   - UI/UX Designer
   - Graphic Designer
   - Logo Designer
   - Social Media Manager
   - Digital Marketer
   - SEO Specialist
   - Data Entry Specialist
   - IT Support Technician
   - Computer Repair
   - Cybersecurity Consultant
   - Data Analyst
   - Database Specialist

4. **🎨 Creative**
   - Photographer
   - Videographer
   - Video Editor
   - Photo Editor
   - Graphic Designer
   - Illustrator
   - Animator
   - Voice-over Artist
   - Content Creator
   - Copywriter
   - Proofreader
   - Translator
   - Script Writer
   - Event Decorator
   - Makeup Artist

5. **📱 Social Media & Content**
   - Facebook Page Manager
   - TikTok Manager
   - Instagram Manager
   - Content Writer
   - Social Media Designer
   - Social Media Advertiser
   - Product Photographer
   - Short-form Video Editor
   - Influencer
   - UGC Creator

6. **🎉 Events**
   - Event Photographer
   - Event Videographer
   - DJ
   - MC
   - Event Planner
   - Decorator
   - Caterer
   - Makeup Artist
   - Hairstylist
   - Sound Technician
   - Lighting Technician
   - Invitation Designer

7. **✍️ Writing & Language**
   - Article Writer
   - Blog Writer
   - Copywriter
   - Proofreader
   - Editor
   - Translator
   - Transcriptionist
   - CV Writer
   - Academic Editor
   - Technical Writer

8. **📊 Business Tasks**
   - Data Entry
   - Excel Specialist
   - Microsoft Word Specialist
   - PowerPoint Designer
   - Internet Researcher
   - Survey Assistant
   - Bookkeeping
   - Invoice Preparation
   - Customer Support
   - Appointment Scheduling
   - Document Formatting

---

## Phase 2: Frontend Refactoring

### 2.1 Navigation Update

Change from:

```
Home
Freelancers
Jobs
Dashboard
Messages
Profile
Admin
```

To:

```
Home
Find Services      (Browse providers + search)
Browse Jobs        (See open requests)
How It Works       (Info page)
Become a Provider  (CTA for registration)
[Auth'd users]
Dashboard
Messages
My Jobs
My Services        (For providers)
Profile
[Admin]
Admin Dashboard
```

### 2.2 Homepage Redesign

**Current:** Focused on traditional freelancing

**New:**

- Hero: "Find someone to get the job done."
- Subheading: "Find trusted tutors, consultants, designers, developers, photographers, technicians and other skilled professionals across Malawi."
- Primary search: "What do you need help with?" with placeholder "Search for a tutor, designer, photographer..."
- Quick category cards:
  - 🎓 Tutoring
  - 💻 Technology
  - 🎨 Design
  - ✍️ Writing
  - 📱 Social Media
  - 💼 Business
  - 📸 Photography
  - 🎉 Events

### 2.3 Search & Discovery Pages

**"Find Services" page:**

- Search bar with autocomplete
- Filters:
  - Service Category (dropdown)
  - Specific Service (multi-select, based on category)
  - Location / Service Area
  - Price range
  - Rating
  - Online / In-person availability
  - Verification status
- Results: Provider cards showing:
  - Profile photo
  - Name
  - Professional headline
  - Rating & review count
  - Services offered
  - Location
  - Price (starting from)
  - Verification badge if applicable

**"Browse Jobs" page:**

- List of open requests
- Filters by service, category, location, budget

### 2.4 Provider Profile Enhancement

Current: Freelancer profile

Enhanced: Service Provider profile with:

- Profile photo
- Full name
- Professional headline (e.g., "Mathematics & Science Tutor")
- Bio/About
- **Services offered** (with specific services selected)
- **Categories**
- **Skills** (keep existing)
- **Location**
- **Online/In-person availability** (checkboxes)
- **Service area** (if in-person)
- **Hourly rate** or **Starting price**
- **Portfolio** (keep existing)
- **Experience** (years, description)
- **Education/Certifications** (new)
- **Verification status** (with badge)
- **Rating** (average, count)
- **Completed jobs count**
- **Reviews/Testimonials** (new)
- **Response time**
- **Availability** (updated when)
- **[Request Service]** button (for clients)

### 2.5 Job/Request Creation

Simplify and categorize:

**Simple form:**

```
What service do you need?

Category dropdown
├ Education & Tutoring
├ Digital & Technology
└ ...

Service selection (based on category)
├ Mathematics Tutor
├ English Tutor
└ ...

Describe what you need
[Text area]

Location
[Dropdown: Blantyre, Lilongwe, etc.]

Service type
○ Online
○ In-person
○ Both

Budget
[Min] - [Max] MWK

When do you need it?
[Date/Timeframe]

[Post Request]
```

### 2.6 Dashboard Separation

**Client Dashboard:**

- Active requests/jobs
- Proposals received
- Active contracts/jobs in progress
- Completed jobs
- Messages
- Saved providers

**Provider Dashboard:**

- Available jobs/requests matching their services
- My services (with quick edit)
- My proposals/offers submitted
- Active contracts/jobs
- Completed jobs
- Earnings overview
- Messages
- Profile completion %
- Verification status
- Action items (e.g., "Complete verification", "Add portfolio")

---

## Phase 3: Backend Refactoring

### 3.1 API Endpoints

**Existing endpoints to preserve:**

- `/auth/*`
- `/users/*`
- `/messages/*`
- `/contracts/*`
- `/proposals/*` (rename concepts but keep API)

**New endpoints to add:**

```
Categories
GET /categories
GET /categories/:id
GET /categories/:id/services

Services
GET /services
GET /services/:id
GET /services/category/:categoryId
GET /services/search?q=...

Provider Profiles (enhance existing)
GET /providers
GET /providers/:id
GET /providers/search?category=...&location=...&service=...
PUT /providers/me
POST /providers/me/services (link services)
DELETE /providers/me/services/:serviceId

Reviews (new)
GET /providers/:id/reviews
POST /reviews (create review after contract complete)
GET /my-reviews (for provider)

Locations (if separate endpoint needed)
GET /locations
```

### 3.2 Job/Request Updates

Enhance existing Job model with optional service linking:

```javascript
{
  id: "job-123",
  clientId: "user-123",

  // Existing fields
  title: "Mathematics Tutor",
  description: "...",
  budget: { min: 5000, max: 10000 },
  status: "OPEN",

  // New fields
  serviceId: "service-456",      // Optional: link to specific service
  categoryId: "category-789",    // Optional: link to category
  location: "Blantyre",
  serviceType: "IN_PERSON",      // or "ONLINE" or "BOTH"
  timeframe: "THIS_WEEK",

  createdAt,
  updatedAt
}
```

### 3.3 Search API

Enhance job search to include service-based discovery:

```
GET /jobs/search?
  category=education
  &service=math-tutor
  &location=blantyre
  &minBudget=5000
  &maxBudget=10000
  &serviceType=in_person

GET /providers/search?
  category=education
  &service=math-tutor
  &location=blantyre
  &minRate=5000
  &maxRate=10000
  &availability=in_person
  &verified=true
  &rating>=4
```

---

## Phase 4: Trust & Verification

### 4.1 Verification System

Keep existing verification workflow:

1. Provider submits verification request
2. Include:
   - Identity (ID photo)
   - CV/Resume
   - Portfolio items
   - Professional information

3. Admin reviews and approves/denies

4. Provider profile displays verification badge

### 4.2 Reviews & Ratings

After contract completion:

1. Client can leave review:

   ```
   Rating: 1-5 stars
   Comment: [text]
   ```

2. Provider profile shows:
   - Average rating
   - Number of reviews
   - Recent reviews with comments

3. Incentivize reviews (future: loyalty points)

### 4.3 Provider Credibility Display

On provider profile:

```
Mary Banda
⭐ 4.9 (24 reviews)
✓ Verified Provider

Mathematics & Science Tutor
📍 Blantyre | 🌐 Online + In-person
MWK 8,000/hour
12 completed jobs
Response time: <2 hours
```

---

## Phase 5: Locations

### 5.1 Malawi Locations

Support locations:

```
Blantyre
Lilongwe
Mzuzu
Zomba
Mangochi
Kasungu
Salima
Dedza
Karonga
Nkhotakota
Machinga
Dowa
Balaka
Other
```

### 5.2 Provider Location Settings

Allow providers to set:

1. **Primary location** (where they are based)
2. **Service area** (which locations they serve in-person)
3. **Online services** (available nationwide if online)

Example: "Mary Banda is based in Blantyre, works in-person in Blantyre & Lilongwe, and offers online tutoring nationwide."

### 5.3 Job Location Filtering

Clients can:

- Post a job for a specific location
- Filter providers by location
- Indicate if they need online or in-person service

---

## Implementation Sequence

### Week 1: Database & API Foundation

1. Add new Prisma models (Category, Service, ProviderService, Location, Review)
2. Run migrations
3. Implement category seeding script
4. Add new API endpoints for categories, services, locations
5. Add provider search endpoint with filters

### Week 2: Backend Enhancements

1. Enhance Job model with serviceId, location, serviceType
2. Update job creation/search endpoints
3. Implement review endpoints
4. Update existing provider endpoints to return new fields

### Week 3: Frontend – Homepage & Search

1. Redesign homepage
2. Build "Find Services" page with provider search
3. Implement service category selection
4. Add filter components

### Week 4: Frontend – Provider Profile

1. Enhance provider profile page
2. Add service selection UI for providers
3. Display reviews/ratings
4. Add verification badge display

### Week 5: Frontend – Job/Request Creation

1. Redesign job creation form
2. Implement service category/service selection
3. Add location and service type options
4. Update dashboard separation

### Week 6: Testing & Polish

1. End-to-end testing
2. Mobile responsiveness
3. Performance optimization
4. Admin dashboard updates

---

## Key Do's and Don'ts

### ✅ DO:

- Reuse existing authentication
- Reuse existing messaging system
- Reuse existing contracts/proposals flow
- Modify terminology to match new direction
- Add service-based discovery on top of existing job system
- Preserve API backward compatibility where possible
- Test after each phase to ensure no breakage

### ❌ DON'T:

- Rebuild the entire application
- Replace Next.js or Express
- Remove working authentication
- Remove working messaging
- Unnecessarily rewrite functioning APIs
- Introduce large new dependencies
- Make database changes that break existing data

---

## Success Criteria

After implementation, GigMalawi should:

1. ✅ Support both service-based discovery AND traditional job posting
2. ✅ Allow providers to select specific services they offer
3. ✅ Enable clients to search by service, location, price, rating
4. ✅ Display provider credibility (verification, reviews, ratings)
5. ✅ Support online and in-person services
6. ✅ Preserve all existing working functionality
7. ✅ Feel like a "service marketplace" not just "freelance platform"
8. ✅ Be understandable to non-technical Malawian users within seconds

---

## Future Considerations

- Mobile app (iOS/Android)
- Real-time notifications
- Escrow/payment integration (Airtel Money, TNM Mpamba)
- Dispute resolution system
- Provider analytics dashboard
- AI-assisted matching
- PWA support

---

**Document Version:** 1.0  
**Last Updated:** August 2026  
**Status:** Strategy Document (Ready for Implementation)
