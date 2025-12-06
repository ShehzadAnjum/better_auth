# Fix: Google OAuth redirect_uri_mismatch Error

## Problem
Google OAuth error:
```
Error 400: redirect_uri_mismatch

You can't sign in to this app because it doesn't comply with Google's OAuth 2.0 policy.
```

**Request details show:**
- `redirect_uri=http://localhost:3001/api/auth/callback/google`
- This URI is not registered in Google Cloud Console

## Root Cause
The redirect URI must be **exactly** registered in Google Cloud Console. Your app is using port 3001, but Google Console only has port 3000 registered (or the URI is missing entirely).

## Solution

### Step 1: Add Redirect URI to Google Cloud Console

1. **Go to Google Cloud Console**:
   - Visit: https://console.cloud.google.com/
   - Navigate to: **APIs & Services** > **Credentials**

2. **Edit Your OAuth 2.0 Client ID**:
   - Find your OAuth 2.0 Client ID (the one with Client ID: `1008434151113-hie7jtd2lr5pkms6fvqolnltv9ejvuo4.apps.googleusercontent.com`)
   - Click on it to edit

3. **Add Authorized Redirect URIs**:
   Under **Authorized redirect URIs**, add **both** of these (one per line):
   ```
   http://localhost:3000/api/auth/callback/google
   http://localhost:3001/api/auth/callback/google
   ```
   
   **Important**: 
   - Include the exact path: `/api/auth/callback/google`
   - Use `http://` (not `https://`) for localhost
   - Use `localhost` (not `127.0.0.1`)
   - Include the port number

4. **Click "Save"**

5. **Wait a few seconds** for Google to update the configuration

### Step 2: Verify Your Environment Variables

Make sure `.env.local` has:
```env
BETTER_AUTH_URL=http://localhost:3001
```

Or if you want to use port 3000:
```env
BETTER_AUTH_URL=http://localhost:3000
```

### Step 3: Restart Dev Server

```bash
# Stop current server (Ctrl+C)
npm run dev
```

## Why Both Ports?

Adding both ports (3000 and 3001) ensures OAuth works regardless of which port Next.js uses:
- If port 3000 is free → Next.js uses 3000
- If port 3000 is busy → Next.js uses 3001

## Important Notes

### Redirect URI Must Match Exactly
The redirect URI must match **EXACTLY**:
- ✅ Protocol: `http://` (not `https://` for localhost)
- ✅ Host: `localhost` (not `127.0.0.1`)
- ✅ Port: Must match your app port (3000 or 3001)
- ✅ Path: `/api/auth/callback/google` (exact path, case-sensitive)

### Common Mistakes
- ❌ Using `https://localhost:3001` (should be `http://`)
- ❌ Using `127.0.0.1` instead of `localhost`
- ❌ Missing the `/api/auth/callback/google` path
- ❌ Wrong port number
- ❌ Extra trailing slash

## Testing

After adding the redirect URI:

1. **Wait 30-60 seconds** for Google to update
2. **Restart your dev server**
3. **Try Google OAuth login again**
4. Should work now! ✅

## For Production

When deploying to production (e.g., Vercel), add your production URL:
```
https://your-app.vercel.app/api/auth/callback/google
```

And update `BETTER_AUTH_URL` in your production environment variables.


