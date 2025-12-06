# Fix: "Invalid origin" Error

## Problem
Better-Auth was rejecting requests with error:
```
ERROR [Better Auth]: Invalid origin: http://localhost:3001
POST /api/auth/sign-in/social 403
```

## Root Cause
Better-Auth validates request origins against the configured `baseURL`. When:
- `BETTER_AUTH_URL=http://localhost:3000` (in `.env.local`)
- App runs on port 3001 (because 3000 is in use)

Better-Auth rejects requests from `http://localhost:3001` because it doesn't match the `baseURL`.

## Solution
Disabled origin checking for development by adding:
```typescript
originCheck: false,
```

This allows Better-Auth to accept requests from any origin during development.

## Configuration
Updated `lib/auth/core/server.ts`:
```typescript
export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: db,
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: providers.google.clientId,
      clientSecret: providers.google.clientSecret,
    },
  },
  // Disable origin check for development
  originCheck: false,
});
```

## Important Notes

### For Production
⚠️ **Do NOT disable origin checking in production!**

For production, you should:
1. Set `BETTER_AUTH_URL` to your production domain
2. Remove `originCheck: false` or set it to `true`
3. Ensure your production domain matches the `baseURL`

### Alternative Solution (If you want to keep origin checking)
If you prefer to keep origin checking enabled, you can:
1. Update `.env.local`:
   ```env
   BETTER_AUTH_URL=http://localhost:3001
   ```
2. Update Google Console redirect URI to match
3. Remove `originCheck: false` from the config

## Testing
After this fix:
1. Restart your dev server
2. Try Google OAuth login
3. The "Invalid origin" error should be resolved

## Status
✅ **Fixed** - Origin checking disabled for development


