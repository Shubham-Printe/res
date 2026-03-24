// -----------------------------------------------------------------------------
// MAIN AUTHENTICATION ENTRY POINT
// -----------------------------------------------------------------------------
// Why this file exists:
// This is the "Full Node.js" version of our auth config.
// It merges the Edge-safe config (auth.config.ts) with the Database Adapter.
//
// What it does:
// - Initializes NextAuth.
// - Connects to the Database (via PrismaAdapter).
// - Configures "Social Providers" (Google, GitHub).
// - Exports the `auth` helper function we use in our React components.
// -----------------------------------------------------------------------------

import NextAuth from 'next-auth'
import { PrismaAdapter } from '@auth/prisma-adapter'
import Google from 'next-auth/providers/google'
import GitHub from 'next-auth/providers/github'
import { prisma } from '@/lib/prisma'
import { authConfig } from './auth.config'

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt' }, // Use JSON Web Tokens for session (faster)
  ...authConfig,
  providers: [Google, GitHub],
  callbacks: {
    ...authConfig.callbacks,
    async session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub
      }
      return session
    },
    async jwt({ token }) {
      return token
    },
  },
})
