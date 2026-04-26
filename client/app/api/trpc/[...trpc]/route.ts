import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "@/server/api/root";
import { db } from "@/lib/db";
import { getToken } from "next-auth/jwt";

const handler = (req: Request) =>
  fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: async () => {
      // Extract session from the request for fetch adapter
      const token = await getToken({
        req: req as any,
        secret: process.env.NEXTAUTH_SECRET,
      });
      const session = token
        ? { user: { id: token.id, email: token.email, role: token.role } }
        : null;
      return { db, session, req } as any;
    },
    onError:
      process.env.NODE_ENV === "development"
        ? ({ path, error }) => {
            console.error(`❌ tRPC error on '${path}':`, error);
          }
        : undefined,
  });

export { handler as GET, handler as POST };

