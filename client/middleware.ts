import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Admin routes - only ADMIN role can access
    if (path.startsWith("/dashboard/admin") && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    // Faculty attempting to access Student Dashboard
    if (
      path.startsWith("/dashboard/student") &&
      token?.role !== "INSTRUCTOR" &&
      token?.role !== "STUDENT"
    ) {
      // Just basic auth check fallthrough
    } else if (
      path.startsWith("/dashboard/student") &&
      token?.role === "INSTRUCTOR"
    ) {
      return NextResponse.redirect(new URL("/dashboard/instructor", req.url));
    }

    // Student attempting to access Faculty Dashboard
    if (path.startsWith("/dashboard/instructor") && token?.role === "STUDENT") {
      return NextResponse.redirect(new URL("/dashboard/student", req.url));
    }

    return NextResponse.next();
  },
  {
    pages: { signIn: "/login" },
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  },
);

export const config = {
  matcher: ["/dashboard/:path*"],
};
