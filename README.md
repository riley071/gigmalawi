# 🇲🇼 GigMalawi – Freelance Marketplace Platform

GigMalawi is a full-stack freelance marketplace built to connect clients and freelancers in Malawi. It supports job posting, proposal management, contracts, secure messaging, and a freelancer verification system to build trust between clients and freelancers on the platform.

---

## 🚀 Features

- User authentication with JWT
- Role-based access (Client, Freelancer, Admin)
- Job posting and browsing with search/filtering
- Proposal submission and review
- Automatic contract creation on proposal acceptance
- Messaging between clients and freelancers
- Freelancer profile management (skills, portfolio, hourly rate)
- Freelancer verification workflow (CV, ID, portfolio review)
- Admin dashboard for user, job, and verification management

---

## 🛠️ Tech Stack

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

| Role           | Capabilities                                                                          |
| -------------- | ------------------------------------------------------------------------------------- |
| **Client**     | Post jobs, review proposals, hire freelancers, manage contracts                       |
| **Freelancer** | Build a profile, browse jobs, submit proposals, track contracts, request verification |
| **Admin**      | Manage users, review verification requests, moderate the platform                     |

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

- **User** — id, fullName, email, passwordHash, role, status
- **FreelancerProfile** — bio, skills, hourlyRate, verificationStatus
- **Job** — title, description, budget, category, status
- **Proposal** — jobId, freelancerId, bidAmount, status
- **Contract** — clientId, freelancerId, amount, status

---

## 🛡️ Security

- JWT-based authentication
- Password hashing with bcrypt
- Role-based authorization
- Protected API routes

---

## 🧠 Roadmap

- Mobile money payment integration (Airtel Money, TNM Mpamba)
- Real-time chat via WebSockets
- File uploads for CVs and ID verification
- In-app and email notifications
- AI-assisted job matching
- Progressive Web App (PWA) support for offline/low-bandwidth use
