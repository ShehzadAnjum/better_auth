# Testing Guide: Authentication Module

## Prerequisites

1. **Environment Variables**: Copy `.env.example` to `.env.local` and fill in:
   - `DATABASE_URL` - Your Neon Postgres connection string
   - `GOOGLE_CLIENT_ID` - Google OAuth client ID
   - `GOOGLE_CLIENT_SECRET` - Google OAuth client secret
   - `BETTER_AUTH_SECRET` - Random secret (min 32 chars)

2. **Database Setup**: 
   - Better-Auth will automatically create tables on first use
   - Ensure your Neon database is accessible

## Manual Testing Checklist

### Phase 2: Foundational (✅ Complete)
- [x] Environment validation works
- [x] Better-Auth server instance created
- [x] Better-Auth client instance created
- [x] Database connection configured
- [x] API route handler accessible at `/api/auth/*`

### Phase 3: User Story 1 - Email/Password Auth

#### T023: Test Sign-Up Flow
1. Navigate to `http://localhost:3000/login`
2. Click "Sign up" to switch to register mode
3. Enter:
   - Email: `test@example.com`
   - Password: `testpassword123` (min 6 chars)
4. Click "Create Account"
5. **Expected**: Account created, automatically signed in, redirected to `/dashboard`

#### T024: Test Sign-In Flow
1. Navigate to `http://localhost:3000/login`
2. Ensure you're in "Sign In" mode
3. Enter:
   - Email: `test@example.com`
   - Password: `testpassword123`
4. Click "Sign In"
5. **Expected**: Signed in, redirected to `/dashboard`

#### T025: Test Error Handling
1. **Invalid Credentials**:
   - Try signing in with wrong password
   - **Expected**: Error message displayed, stay on login page
2. **Invalid Email**:
   - Try signing up with invalid email (e.g., "notanemail")
   - **Expected**: Validation error, form not submitted
3. **Short Password**:
   - Try signing up with password < 6 characters
   - **Expected**: Validation error, form not submitted

## API Endpoint Testing

### Test API Routes (using curl or Postman)

```bash
# Check if API is accessible
curl http://localhost:3000/api/auth/session

# Sign up
curl -X POST http://localhost:3000/api/auth/sign-up/email \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","name":"Test User"}'

# Sign in
curl -X POST http://localhost:3000/api/auth/sign-in/email \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

## Automated Testing (Future)

Once Jest is set up (T046), we'll add:
- Unit tests for env validation
- Unit tests for route protection helpers
- Integration tests for auth flows

## Known Issues / Notes

- Database tables are created automatically by Better-Auth on first use
- JWT sessions are used (no database session table needed)
- Google OAuth requires proper callback URL configuration in Google Console


