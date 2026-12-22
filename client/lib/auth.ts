import { db } from "@/lib/db";
import bcrypt from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export const authOptions: NextAuthOptions = {
  providers: [
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID ?? "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
          }),
        ]
      : []),

    // Standard email/password login (Student)
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await db.user.findUnique({
          where: { email: credentials.email.trim().toLowerCase() },
        });
        if (
          !user?.hashedPassword ||
          user.role !== "STUDENT" ||
          !(await bcrypt.compare(credentials.password, user.hashedPassword))
        )
          return null;
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),

    // Faculty OTP login
    CredentialsProvider({
      id: "faculty-otp",
      name: "Faculty OTP",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        otp: { label: "OTP", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password || !credentials?.otp)
          return null;

        try {
          const res = await fetch(
            `${BACKEND_URL}/api/auth/faculty/verify-otp`,
            {
              method: "POST",
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
                otp: credentials.otp,
              }),
              headers: { "Content-Type": "application/json" },
            },
          );

          if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error || "OTP verification failed");
          }
          const user = await res.json();
          return user;
        } catch (error: any) {
          console.error("Faculty OTP error:", error);
          throw new Error(error.message || "OTP verification failed");
        }
      },
    }),

    // Admin login
    CredentialsProvider({
      id: "admin-login",
      name: "Admin Login",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        try {
          const res = await fetch(`${BACKEND_URL}/api/auth/admin/login`, {
            method: "POST",
            body: JSON.stringify(credentials),
            headers: { "Content-Type": "application/json" },
          });

          if (!res.ok) return null;
          const user = await res.json();
          return user;
        } catch (error) {
          console.error("Admin auth error:", error);
          return null;
        }
      },
    }),
  ],

  session: { strategy: "jwt" },
  pages: { signIn: "/login" },

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        try {
          const res = await fetch(`${BACKEND_URL}/api/auth/sync-google`, {
            method: "POST",
            body: JSON.stringify({ email: user.email, name: user.name }),
            headers: { "Content-Type": "application/json" },
          });
          if (!res.ok) return false;
          const dbUser = await res.json();
          user.id = dbUser.id;
          (user as any).role = dbUser.role;
        } catch (error) {
          console.error("Failed to sync Google user via API", error);
          return false;
        }
      }
      return true;
    },

    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role || "STUDENT";
        token.email = user.email;
        token.name = user.name || (user as any).name || "";
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user && token) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
        session.user.email = token.email ?? session.user.email;
        session.user.name = (token.name as string) || session.user.name || "";
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};
