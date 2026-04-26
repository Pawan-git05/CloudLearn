'use client';

import { SessionProvider } from 'next-auth/react';
import { TRPCReactProvider } from './trpc-provider';
import { ThemeProvider } from '../theme-provider';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <SessionProvider>
        <TRPCReactProvider>{children}</TRPCReactProvider>
      </SessionProvider>
    </ThemeProvider>
  );
}
