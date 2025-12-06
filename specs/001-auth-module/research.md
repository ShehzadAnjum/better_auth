# Research: Better-Auth Integration

**Date**: 2025-01-27  
**Feature**: Reusable Authentication Module

## Better-Auth API Research

### Decision: Use `betterAuth` function from `better-auth` package

**Rationale**: The package exports `betterAuth` as the main function for creating an auth instance. This is the recommended approach per package structure analysis.

**Alternatives considered**: 
- Custom auth implementation - Rejected: Better-Auth provides battle-tested, secure authentication
- Other auth libraries (NextAuth, Clerk) - Rejected: User specifically requested Better-Auth

### Better-Auth Setup Pattern

**Decision**: Use `betterAuth()` function with configuration object

**Pattern**:
```typescript
import { betterAuth } from "better-auth";

export const auth = betterAuth({
  database: { ... },
  providers: { ... },
  session: { ... }
});
```

**Rationale**: This is the standard Better-Auth initialization pattern based on package exports.

### Database Adapter

**Decision**: Use Neon Postgres with Better-Auth's database adapter

**Rationale**: 
- Better-Auth supports PostgreSQL via adapters
- Neon is serverless Postgres, compatible with standard Postgres drivers
- User requirement: Neon Postgres

**Implementation**: Need to check Better-Auth's adapter documentation for exact setup

### Google OAuth Provider

**Decision**: Configure Google provider using Better-Auth's social provider system

**Pattern** (to be verified):
```typescript
providers: {
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  }
}
```

**Rationale**: Better-Auth has built-in OAuth provider support

### JWT Sessions

**Decision**: Use Better-Auth's JWT session strategy

**Rationale**: User requirement: JWT sessions. Better-Auth supports JWT session strategy.

**Configuration** (to be verified):
```typescript
session: {
  strategy: "jwt"
}
```

### Next.js App Router Integration

**Decision**: Use Better-Auth's Next.js handler for App Router

**Pattern** (to be verified):
```typescript
// app/api/auth/[...all]/route.ts
import { auth } from "@/lib/auth";
export const { GET, POST } = auth.handler;
```

**Rationale**: Better-Auth provides Next.js integration handlers

## Open Questions (NEEDS CLARIFICATION)

1. **Database Schema**: What schema does Better-Auth expect? Does it provide migrations or do we define tables manually?
2. **Neon Adapter**: Does Better-Auth have a specific Neon adapter or do we use a generic Postgres adapter?
3. **Environment Variables**: What exact env vars does Better-Auth require beyond DATABASE_URL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET?
4. **Client Setup**: How to set up the client-side Better-Auth instance for React components?
5. **Middleware**: What's the recommended pattern for Next.js middleware with Better-Auth?

## Next Steps

1. Check Better-Auth official documentation for:
   - Database schema requirements
   - Neon/Postgres adapter setup
   - Next.js App Router integration
   - Client-side setup
   - Middleware patterns

2. Verify all configuration options match Better-Auth's latest API

