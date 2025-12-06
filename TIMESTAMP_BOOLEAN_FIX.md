# Fix: Timestamp/Boolean Mismatch Error

## Problem
Error when creating user (both Google OAuth and email/password):
```
error: invalid input syntax for type timestamp: "true"
error: invalid input syntax for type timestamp: "false"
```

## Root Cause
Better-Auth is trying to insert boolean values (`true`/`false`) into the `emailVerified` timestamp column. This is a schema mismatch:
- **Database column**: `emailVerified` is `timestamp without time zone` (nullable)
- **Better-Auth code**: Tries to insert boolean values

The error occurs because Better-Auth converts the boolean to a string (`"true"` or `"false"`) and tries to insert it into a timestamp column.

## Solution Attempted
1. ✅ Added `mapProfileToUser` to handle Google OAuth profile mapping
2. ✅ Omitted `emailVerified` from mapping (let Better-Auth handle it)
3. ⚠️ **Still investigating** - This might be a Better-Auth version/schema issue

## Current Status
- Build passes ✅
- Type errors fixed ✅
- Runtime error persists ⚠️

## Next Steps to Investigate
1. Check if Better-Auth version 1.4.5 has a known issue with timestamp columns
2. Check if we need to re-run migrations with correct schema
3. Check if we need to configure Better-Auth to use boolean instead of timestamp
4. Check Better-Auth documentation for emailVerified field type

## Temporary Workaround
Omit `emailVerified` from `mapProfileToUser` - Better-Auth will set it to `null` by default, which is valid for the timestamp column.

## Testing
After fix:
1. Restart dev server
2. Test Google OAuth login
3. Test email/password sign-up
4. Check if errors are resolved


