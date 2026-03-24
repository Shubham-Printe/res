// -----------------------------------------------------------------------------
// AUTHENTICATION CONFIGURATION (EDGE COMPATIBLE)
// -----------------------------------------------------------------------------
// Why this file exists:
// Next.js Middleware runs on the "Edge" (a limited runtime, not full Node.js).
// Prisma cannot run on the Edge.
// So we must split our Auth config into two parts:
// 1. Logic that CAN run on Edge (Redirects, Route protection) -> This file.
// 2. Logic that CANNOT run on Edge (Database adapters) -> auth.ts
//
// What it does:
// - Defines the login page URL.
// - Defines the "authorized" callback: This is the security guard.
//   It runs on every request to check if the user is allowed to access the page.
// -----------------------------------------------------------------------------

import type { NextAuthConfig } from 'next-auth'

export const authConfig = {
  pages: {
    signIn: '/login', // We will build this custom page
  },
  providers: [
    // Providers are configured in auth.ts to avoid Edge issues
  ],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard')

      if (isOnDashboard) {
        if (isLoggedIn) return true
        return false // Redirect unauthenticated users to login page
      } else if (isLoggedIn && nextUrl.pathname === '/login') {
        return Response.redirect(new URL('/dashboard', nextUrl))
      }
      return true
    },
  },
} satisfies NextAuthConfig
