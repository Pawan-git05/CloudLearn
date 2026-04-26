import express from 'express';
import cors from 'cors';
import * as trpcExpress from '@trpc/server/adapters/express';
import { appRouter } from './src/api/root';
import { createTRPCContext } from './src/api/trpc';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import webhookRoutes from './routes/webhook';
import featureRoutes from './routes/features';
import dashboardRoutes from './routes/dashboard';
import codeExecutionRoutes from './routes/codeExecution';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: [process.env.CLIENT_URL || 'http://localhost:3000', 'http://localhost:3001'], credentials: true }));

// Stripe Webhook needs raw body, so we use a route specific middleware over there!
// Express raw middleware for stripe webhook
app.use('/api/webhook', express.raw({ type: 'application/json' }), webhookRoutes);

// JSON body parser for everything else
app.use(express.json());

// Set up standard REST routes that were extracted from app/api
app.use('/api/auth', authRoutes);
app.use('/api/features', featureRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/code', codeExecutionRoutes);

// Setup tRPC
app.use(
  '/api/trpc',
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext: createTRPCContext,
  })
);

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
