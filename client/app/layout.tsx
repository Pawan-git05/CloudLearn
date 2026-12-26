import type { Metadata } from "next";

import "./globals.css";
import { ClientProviders } from "@/components/providers/client-provider";

export const metadata: Metadata = {
  title: "CloudLearn | Semester library",
  description:
    "Browse B.Tech CSE, BCA and MCA papers, syllabi and notes by semester and subject.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={` min-h-screen bg-background text-foreground antialiased selection:bg-red-500/30 relative`}
      >
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
