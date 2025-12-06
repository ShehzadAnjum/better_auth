# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Verify Environment Variables

```bash
# Check .env.local exists and has all required variables
cat .env.local
```

Required variables:
- `DATABASE_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL` (optional, defaults to http://localhost:3000)

### Step 2: Start the Server

```bash
npm run dev
```

Wait for: `✓ Ready in X.Xs` and `Local: http://localhost:3000`

### Step 3: Test the Application

1. **Open Login Page**: http://localhost:3000/login

2. **Test Sign-Up**:
   - Click "Sign up"
   - Enter email and password
   - Click "Sign Up"
   - Should redirect to `/dashboard`

3. **Test Sign-In**:
   - Sign out first
   - Enter credentials
   - Click "Sign In"
   - Should redirect to `/dashboard`

4. **Test Google OAuth**:
   - Click "Continue with Google"
   - Complete OAuth flow
   - Should redirect to `/dashboard`

5. **Test Protected Routes**:
   - While logged out, visit `/dashboard`
   - Should redirect to `/login`
   - While logged in, visit `/dashboard`
   - Should show dashboard

## ✅ Quick Verification

```bash
# Check if server is running
curl http://localhost:3000/api/auth/session

# Run tests
npm test

# Check build
npm run build
```

## 🐛 Quick Troubleshooting

**Server won't start?**
- Check `.env.local` has all variables
- Check port 3000 is available

**Database errors?**
- Verify `DATABASE_URL` is correct
- Check database is accessible

**OAuth not working?**
- Check redirect URI in Google Console
- Verify `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`

**Need more details?** See `USAGE_GUIDE.md` for comprehensive guide.

