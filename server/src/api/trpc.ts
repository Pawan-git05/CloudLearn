import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { getToken } from "next-auth/jwt";
import * as trpcExpress from '@trpc/server/adapters/express';
import { db } from "./db";

/**
 * Creates the tRPC context from an Express Request object.
 */
export const createTRPCContext = async (
  opts: trpcExpress.CreateExpressContextOptions
) => {
  const { req, res } = opts;
  const token = await getToken({ req: req as any, secret: process.env.NEXTAUTH_SECRET });
  
  // reconstruct session object matching NextAuth layout
  const session = token ? { user: { id: token.id as string, email: token.email as string, role: token.role as string } } : null;

  return {
    db,
    session,
    req,
  };
};

/**
 * Initialize tRPC with SuperJSON transformer and error formatter.
 */
const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape }) {
    return shape;
  },
});

// ─── Public Procedure (no auth required) ──────────────────────────────────────
export const publicProcedure = t.procedure;

// ─── Auth guard ───────────────────────────────────────────────────────────────
const enforceUserIsAuthed = t.middleware(({ ctx, next }) => {
  if (!ctx.session?.user) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  return next({
    ctx: {
      session: { ...ctx.session, user: ctx.session.user },
    },
  });
});

export const protectedProcedure = t.procedure.use(enforceUserIsAuthed);

// ─── Admin guard ──────────────────────────────────────────────────────────────
const enforceUserIsAdmin = t.middleware(({ ctx, next }) => {
  if (!ctx.session?.user || ctx.session.user.role !== "ADMIN") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
  }
  return next({
    ctx: {
      session: { ...ctx.session, user: ctx.session.user },
    },
  });
});

export const adminProcedure = t.procedure.use(enforceUserIsAdmin);

export const router = t.router;
export const mergeRouters = t.mergeRouters;
export const middleware = t.middleware;