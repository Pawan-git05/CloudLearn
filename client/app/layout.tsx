import type { Metadata } from "next";

import "./globals.css";
import { ClientProviders } from "@/components/providers/client-provider";

export const metadata: Metadata = {
  title: "CloudLearn | Cloud & computer science",
  description:
    "Learn cloud architecture, AWS and computer science through guided practice.",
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
