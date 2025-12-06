# Fix: Google OAuth Callback 404 Error

## Problem
Browser console shows repeated 404 errors:
```
GET http://localhost:3000/api/auth/callback/google?... 404 (Not Found)
```

## Root Cause
- `BETTER_AUTH_URL` is set to `http://localhost:3000` in `.env.local`
- Better-Auth uses this `baseURL` to construct the OAuth redirect URI
- Google redirects to `http://localhost:3000/api/auth/callback/google`
- But the app is running on port **3001** (because 3000 is in use)
- So the callback route doesn't exist on port 3000 → 404 error

## Solution

### Step 1: Update `.env.local`
Change `BETTER_AUTH_URL` to match the actual port:

```env
BETTER_AUTH_URL=http://localhost:3001
```

### Step 2: Update Google Console
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to: **APIs & Services** > **Credentials**
3. Click on your OAuth 2.0 Client ID
4. Under **Authorized redirect URIs**, add:
   ```
   http://localhost:3001/api/auth/callback/google
   ```
5. Click **Save**

### Step 3: Restart Dev Server
```bash
# Stop current server (Ctrl+C)
npm run dev
```

## Alternative: Use Port 3000
If you prefer to use port 3000:

1. **Stop process on port 3000**:
   ```bash
   lsof -ti:3000 | xargs kill -9
   ```

2. **Keep `.env.local` as**:
   ```env
   BETTER_AUTH_URL=http://localhost:3000
   ```

3. **Restart dev server** (it will use port 3000)

## Why This Happens
Better-Auth constructs the OAuth redirect URI using the `baseURL` configuration:
- `baseURL` = `http://localhost:3000`
- Redirect URI = `{baseURL}/api/auth/callback/google`
- Result = `http://localhost:3000/api/auth/callback/google`

But if Next.js uses a different port (3001), the route doesn't exist there.

## Important
The redirect URI must match **EXACTLY**:
- ✅ Protocol: `http://` (not `https://` for localhost)
- ✅ Host: `localhost` (not `127.0.0.1`)
- ✅ Port: Must match your app port
- ✅ Path: `/api/auth/callback/google` (exact path)

## After Fix
1. Restart dev server
2. Try Google OAuth login again
3. Should redirect to the correct port and work


