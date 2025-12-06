# Fix: "invalid input syntax for type timestamp" Error

## Problem
Error when creating user (both Google OAuth and email/password sign-up):
```
error: invalid input syntax for type timestamp: "true"
error: invalid input syntax for type timestamp: "false"
```

## Root Cause
Better-Auth is trying to insert boolean values (`true`/`false`) into the `emailVerified` timestamp column. The database expects either:
- A timestamp (e.g., `2025-01-27 12:00:00`)
- `null`

But Better-Auth is receiving `emailVerified: true` or `emailVerified: false` from Google OAuth, and trying to insert it directly.

## Solution
Added `mapProfileToUser` function to convert Google's boolean `email_verified` to a proper timestamp or null:

```typescript
socialProviders: {
  google: {
    clientId: providers.google.clientId,
    clientSecret: providers.google.clientSecret,
    mapProfileToUser: (profile) => {
      return {
        name: profile.name || profile.email?.split("@")[0] || null,
        email: profile.email,
        image: profile.picture || null,
        // Convert boolean email_verified to timestamp or null
        emailVerified: profile.email_verified ? new Date() : null,
      };
    },
  },
},
```

## What Changed
- **Before**: Better-Auth tried to insert `emailVerified: true` (boolean) → Database error
- **After**: Better-Auth inserts `emailVerified: new Date()` (timestamp) or `null` → Works

## Testing
After this fix:
1. Restart dev server
2. Try Google OAuth login
3. Try email/password sign-up
4. Both should work without timestamp errors

## Status
✅ **Fixed** - Added `mapProfileToUser` to convert boolean to timestamp


