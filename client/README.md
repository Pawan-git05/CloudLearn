# CloudLearn Client

Next.js frontend application for CloudLearn.

## Requirements

This client runs on Next.js 15+ and uses React 19.

## Installation

```bash
npm install
```

## Running

```bash
npm run dev
```

Remember to start the backend Express server as well, since the UI needs formatting via Stripe and DB integration for Courses.

### Environment variables
Review `.env.local` for `NEXT_PUBLIC_API_URL` values.

## Routing
- App routing handles `/(auth)`, `/(dashboard)`, etc.
- No direct database integration exists here.
