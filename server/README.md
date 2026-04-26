# CloudLearn Server

Express backend application for CloudLearn. Handled by Node.js using `tsx`.

## Architecture Details
This backend hosts the core Business Logic.

- `/routes/auth.ts`: Authentication flows.
- `/routes/webhook.ts`: Stripe specific webhooks parsing for payments.
- `/src/api/trpc.ts`: tRPC configurations.
- Prisma acts as the core ORM layer connecting to PostgreSQL database.

## Environment variables

Add a `.env` file specifying DB access:
```env
DATABASE_URL="postgresql://user:pw@host"
```

## Running the Server

Install deps:
```bash
npm install
```

Start the API:
```bash
npm run dev  # uses tsx to run server.ts with watch
```

API operates on port 4000: `http://localhost:4000/api/health`
