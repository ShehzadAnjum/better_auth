# Google OAuth Fix - Port Mismatch & User Creation

## Issues Fixed ✅

### 1. Database Schema Fix
- **Problem**: User table `name` column was `NOT NULL`, but Google OAuth might not always provide a name
- **Solution**: Made `name` column nullable in the database
- **Status**: ✅ Fixed

### 2. Better-Auth Configuration
- **Problem**: Invalid `session.strategy: "jwt"` config (not a valid option)
- **Solution**: Removed session config - Better-Auth uses JWT by default
- **Status**: ✅ Fixed

### 3. Port Mismatch (Main Issue)
- **Problem**: Google OAuth redirect URI configured for port 3000, but app runs on port 3001
- **Solution**: Update Google Console OR update `BETTER_AUTH_URL` in `.env.local`
- **Status**: ⚠️ **ACTION REQUIRED**

## Action Required: Fix Port Mismatch

You have **two options**:

### Option 1: Update Google Console (Recommended)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to: **APIs & Services** > **Credentials**
3. Click on your OAuth 2.0 Client ID
4. Under **Authorized redirect URIs**, add:
   ```
   http://localhost:3001/api/auth/callback/google
   ```
5. Click **Save**
6. Restart your dev server

### Option 2: Use Port 3000
1. Stop any process using port 3000:
   ```bash
   # Find and kill process on port 3000
   lsof -ti:3000 | xargs kill -9
   ```
2. Update `.env.local`:
   ```env
   BETTER_AUTH_URL=http://localhost:3000
   ```
3. Restart dev server (it will use port 3000)

### Option 3: Configure Both Ports (Best for Development)
Add both redirect URIs in Google Console:
- `http://localhost:3000/api/auth/callback/google`
- `http://localhost:3001/api/auth/callback/google`

This way, it works regardless of which port Next.js uses.

## Important Notes

### Redirect URI Must Match Exactly
The redirect URI must match **EXACTLY**:
- ✅ Protocol: `http://` (not `https://` for localhost)
- ✅ Host: `localhost` (not `127.0.0.1`)
- ✅ Port: Must match your app port (3000 or 3001)
- ✅ Path: `/api/auth/callback/google` (exact path)

### Current Configuration
- App running on: **Port 3001** (because 3000 is in use)
- `BETTER_AUTH_URL` in `.env.local`: `http://localhost:3000`
- Google redirect URI: Must match the port your app is actually using

## Testing

After fixing the redirect URI:

1. **Restart dev server**:
   ```bash
   npm run dev
   ```

2. **Test Google OAuth**:
   - Go to `http://localhost:3001/login` (or 3000 if you chose Option 2)
   - Click "Continue with Google"
   - Select your Google account
   - Should redirect back to `/dashboard` successfully

## What Was Fixed

1. ✅ Database: `name` column is now nullable
2. ✅ Build: Removed invalid session config
3. ✅ Type errors: Fixed Better-Auth configuration

## Next Steps

1. **Update Google Console** with the correct redirect URI
2. **Restart dev server**
3. **Test Google OAuth login**

The "unable_to_create_user" error should be resolved now that:
- The `name` field is nullable
- The redirect URI matches the correct port


