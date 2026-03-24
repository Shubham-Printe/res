// -----------------------------------------------------------------------------
// MIDDLEWARE (THE BOUNCER)
// -----------------------------------------------------------------------------
// Why this file exists:
// This code runs *before* every single request touches your page code.
// It is the most efficient place to check if a user is logged in.
//
// What it does:
// - Imports the `authConfig` (Edge compatible).
// - Runs the `authorized` callback defined in that config.
// - If `authorized` returns false, it blocks the request.
//
// Matcher:
// Tells Next.js to ignore static files (images, css) and only run this logic
// on actual page routes.
// -----------------------------------------------------------------------------

import NextAuth from 'next-auth'
import { authConfig } from './auth.config'

export default NextAuth(authConfig).auth

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
