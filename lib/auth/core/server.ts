import { betterAuth } from "better-auth";
import { env } from "../config/env";
import { providers } from "../config/providers";
import { db } from "../adapters/db-adapter";

/**
 * Better-Auth server instance
 * 
 * This is the core authentication server configuration.
 * Configured with:
 * - Neon Postgres database (via Pool - Better-Auth creates Kysely internally)
 * - JWT session strategy
 * - Google OAuth provider
 * - Environment-based configuration
 * 
 * Better-Auth detects PostgreSQL by checking for "connect" method on the Pool.
 * It will create PostgresDialect and Kysely instance internally.
 */
export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: db, // Neon Pool - Better-Auth detects PostgreSQL and creates adapter internally
  emailAndPassword: {
    enabled: true, // Enable email/password authentication
  },
  // JWT sessions are the default in Better-Auth - no explicit config needed
  socialProviders: {
    google: {
      clientId: providers.google.clientId,
      clientSecret: providers.google.clientSecret,
      // Map Google profile to user fields
      mapProfileToUser: (profile) => {
        return {
          name: profile.name || profile.email?.split("@")[0] || undefined,
          email: profile.email,
          image: profile.picture || undefined,
          // Omit emailVerified - we'll handle it in the hook
        };
      },
    },
  },
  // Disable origin check for development
  // Better-Auth validates request origin against baseURL
  // In development, Next.js may use different ports, so we disable this check
  originCheck: false,
});

/**
 * Type export for auth instance
 */
export type Auth = typeof auth;

