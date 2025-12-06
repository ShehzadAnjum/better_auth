# Usage & Testing Guide

Complete guide for using and testing the Better-Auth authentication module.

## 📋 Prerequisites

### 1. Environment Variables

Ensure your `.env.local` file has all required variables:

```env
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
BETTER_AUTH_SECRET=qS54Cl8bOYimq6feauAlbURsVYMQk0ON30B3MvDBCo=
BETTER_AUTH_URL=http://localhost:3000
```

**To verify your env vars are loaded:**
```bash
# Check if .env.local exists
ls -la .env.local

# Verify format (don't show actual secrets)
cat .env.local | grep -E "^[A-Z_]+=" | cut -d'=' -f1
```

### 2. Database Setup

- **Neon Postgres**: Ensure your `DATABASE_URL` is correct and accessible
- **Auto-migration**: Better-Auth will automatically create tables on first use
- **No manual migration needed**: Tables are created when you first sign up a user

### 3. Google OAuth Setup

- OAuth consent screen completed
- OAuth 2.0 credentials created
- Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

## 🚀 Starting the Application

### Step 1: Install Dependencies (if needed)

```bash
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

You should see:
```
▲ Next.js 14.2.33
- Local:        http://localhost:3000
- Ready in X.Xs
```

### Step 3: Verify Server is Running

Open your browser and navigate to:
- **Login Page**: http://localhost:3000/login
- **Home Page**: http://localhost:3000

## 🧪 Testing Authentication Flows

### Test 1: Email/Password Sign-Up

**Steps:**
1. Navigate to `http://localhost:3000/login`
2. Click "Sign up" (or toggle to register mode)
3. Fill in the form:
   - **Email**: `test@example.com`
   - **Password**: `password123` (min 6 characters)
4. Click "Sign Up"
5. **Expected**: 
   - Form submits
   - Loading state shows
   - Redirects to `/dashboard`
   - User is logged in

**Verify:**
- Check browser console for errors
- Check Network tab for API calls to `/api/auth/sign-up/email`
- User should see dashboard with their email

### Test 2: Email/Password Sign-In

**Steps:**
1. If already signed up, sign out first (or use incognito)
2. Navigate to `http://localhost:3000/login`
3. Ensure you're in "Sign In" mode
4. Enter credentials:
   - **Email**: `test@example.com`
   - **Password**: `password123`
5. Click "Sign In"
6. **Expected**:
   - Redirects to `/dashboard`
   - Session is created
   - User info displayed

**Verify:**
- Check Network tab for `/api/auth/sign-in/email`
- Check cookies for `better-auth.session_token`
- Refresh page - should stay logged in

### Test 3: Google OAuth Sign-In

**Steps:**
1. Navigate to `http://localhost:3000/login`
2. Click "Continue with Google" button
3. **Expected**:
   - Redirects to Google OAuth consent screen
   - After consent, redirects back to app
   - User is logged in
   - Redirects to `/dashboard`

**Verify:**
- Google OAuth flow completes
- User data is saved to database
- Session cookie is set
- Can access protected routes

**Troubleshooting:**
- **"Redirect URI mismatch"**: Check Google Console has exact URL: `http://localhost:3000/api/auth/callback/google`
- **"Access blocked"**: If using External audience, add your email to test users list
- **"Invalid client"**: Verify `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env.local`

### Test 4: Protected Route Access (Unauthenticated)

**Steps:**
1. Sign out (or use incognito window)
2. Navigate directly to `http://localhost:3000/dashboard`
3. **Expected**:
   - Automatically redirected to `/login`
   - URL includes redirect parameter: `/login?redirect=/dashboard`

**Verify:**
- Middleware intercepts request
- Redirect happens before page loads
- Login page shows

### Test 5: Protected Route Access (Authenticated)

**Steps:**
1. Sign in (email/password or Google)
2. Navigate to `http://localhost:3000/dashboard`
3. **Expected**:
   - Dashboard page loads
   - User information displayed
   - No redirect

**Verify:**
- User email shown
- User name shown (if available)
- Profile image shown (if available from OAuth)
- Sign out button works

### Test 6: Sign-Out

**Steps:**
1. While logged in, navigate to `/dashboard`
2. Click "Sign Out" button
3. **Expected**:
   - Session is cleared
   - Redirects to `/login`
   - Cannot access protected routes

**Verify:**
- Session cookie is removed
- Trying to access `/dashboard` redirects to login
- Can sign in again with same credentials

### Test 7: Session Persistence

**Steps:**
1. Sign in
2. Refresh the page (F5 or Cmd+R)
3. **Expected**:
   - Still logged in
   - Session persists
   - No need to sign in again

**Verify:**
- Session cookie still present
- User data still accessible
- Protected routes still accessible

### Test 8: Error Handling

**Test Invalid Credentials:**
1. Try signing in with wrong password
2. **Expected**: Error message displayed

**Test Invalid Email:**
1. Try signing up with invalid email format
2. **Expected**: Browser validation prevents submission

**Test Short Password:**
1. Try signing up with password < 6 characters
2. **Expected**: Browser validation prevents submission

## 🔍 Debugging & Verification

### Check API Endpoints

Test API endpoints directly:

```bash
# Check session (should return null if not logged in)
curl http://localhost:3000/api/auth/session

# Check if server is running
curl http://localhost:3000/api/auth/session -v
```

### Check Browser Console

Open DevTools (F12) and check:
- **Console**: For JavaScript errors
- **Network**: For API request/response
- **Application > Cookies**: For session cookies

### Check Server Logs

Watch terminal where `npm run dev` is running:
- Look for database connection errors
- Look for API request logs
- Look for authentication errors

### Verify Database

If you have database access:
```sql
-- Check if user table exists
SELECT * FROM user LIMIT 1;

-- Check if session table exists
SELECT * FROM session LIMIT 1;
```

Better-Auth creates these tables automatically on first use.

## 🐛 Common Issues & Solutions

### Issue: "Failed to initialize database adapter"

**Solution:**
- Check `DATABASE_URL` is correct
- Ensure database is accessible
- Check network connection to Neon

### Issue: "Invalid input: expected string, received undefined"

**Solution:**
- Verify all env vars in `.env.local`
- Restart dev server after changing `.env.local`
- Check for typos in variable names

### Issue: "Redirect URI mismatch" (Google OAuth)

**Solution:**
- Go to Google Cloud Console
- Check authorized redirect URIs
- Must be exactly: `http://localhost:3000/api/auth/callback/google`
- No trailing slash, exact match

### Issue: Page shows "500 Internal Server Error"

**Solution:**
- Check server logs in terminal
- Verify environment variables are set
- Check database connection
- Restart dev server

### Issue: "Module not found" errors

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📊 Expected Behavior Summary

| Action | Expected Result |
|--------|-----------------|
| Visit `/login` | Login page loads |
| Sign up | Creates account, logs in, redirects to `/dashboard` |
| Sign in | Logs in, redirects to `/dashboard` |
| Google OAuth | Redirects to Google, then back, logs in |
| Visit `/dashboard` (not logged in) | Redirects to `/login` |
| Visit `/dashboard` (logged in) | Shows dashboard with user info |
| Sign out | Clears session, redirects to `/login` |
| Refresh page | Session persists |

## ✅ Testing Checklist

Use this checklist to verify everything works:

- [ ] Dev server starts without errors
- [ ] Login page loads at `/login`
- [ ] Can sign up with email/password
- [ ] Can sign in with email/password
- [ ] Can sign in with Google OAuth
- [ ] Protected routes redirect when not authenticated
- [ ] Protected routes accessible when authenticated
- [ ] Sign out works
- [ ] Session persists on page refresh
- [ ] Error messages display correctly
- [ ] Form validation works
- [ ] Loading states show during API calls

## 🎯 Next Steps After Testing

Once all tests pass:

1. **Production Setup**:
   - Update `BETTER_AUTH_URL` to production domain
   - Add production redirect URI to Google OAuth
   - Set up production database

2. **Enhancements** (Optional):
   - Email verification
   - Password reset
   - More social providers
   - Two-factor authentication

3. **Deployment**:
   - Deploy to Vercel/your platform
   - Configure production environment variables
   - Test production flows

## 📚 Additional Resources

- **Module README**: `lib/auth/README.md`
- **Implementation Status**: `IMPLEMENTATION_STATUS.md`
- **Google OAuth Setup**: `GOOGLE_OAUTH_SETUP.md`
- **Testing Guide**: `TESTING.md`

---

**Need Help?** Check server logs, browser console, and verify all environment variables are set correctly.


