🏗 CloudLearn – System Architecture Document

Version: 1.0
Status: Draft

1️⃣ Architecture Overview

CloudLearn follows a serverless-first, type-safe fullstack architecture built on modern web technologies.

Core Stack

Frontend & Runtime: Next.js (App Router)

API Layer: tRPC

ORM: Prisma

Database: PostgreSQL (Hosted on Neon)

Authentication: NextAuth (JWT)

Payments: Stripe

Deployment: Vercel

2️⃣ High-Level System Flow
User (Browser)
      ↓
Next.js App (UI + Server Components)
      ↓
tRPC Procedures
      ↓
Prisma ORM
      ↓
Neon (PostgreSQL)
      ↓
External Services
  - Stripe (Payments)
  - Video CDN

3️⃣ Application Layers
Presentation Layer

React components

App Router pages

Server & client components

API Layer

tRPC routers

Input validation via Zod

Role-based authorization

Data Access Layer

Prisma client

Type-safe DB queries

Migration control

Database Layer

Neon PostgreSQL

Indexed foreign keys

Unique constraints

4️⃣ Serverless Architecture

CloudLearn is deployed on Vercel:

Each API call runs in serverless environment

Prisma uses singleton pattern to prevent connection exhaustion

Neon handles serverless DB scaling

5️⃣ External Integrations
Stripe

Checkout sessions

Webhook handling

Payment confirmation

Idempotent enrollment creation

Video Hosting

Cloudflare Stream / S3 + CloudFront

Signed URLs

CDN delivery

6️⃣ Scalability Strategy
Phase 1 – MVP

Single deployment

Neon serverless

Optimized schema

Phase 2 – Growth

Redis caching

DB indexing optimization

Background job queue

Phase 3 – Large Scale

Read replicas

Dedicated DB compute

Monitoring & observability

7️⃣ Deployment Architecture
Vercel (Frontend + API)
        ↓
Neon (Database)
        ↓
Stripe (Payments)

8️⃣ Design Principles

End-to-end type safety

Clean modular separation

Serverless-first

Secure-by-design

Scalable schema

No REST boilerplate