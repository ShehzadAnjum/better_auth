# Google OAuth Setup Guide for Better-Auth

## Step 1: Complete OAuth Consent Screen

You're currently on the "Audience" step. Here's what to do:

### Audience Selection
- **For Development/Testing**: Choose **"External"** 
  - This allows any Google user to sign in during testing
  - Your app starts in "Testing" mode
  - You can add test users
  - Easier for development

- **For Production (Organization Only)**: Choose **"Internal"**
  - Only users in your Google Workspace can sign in
  - No verification needed
  - Limited to your organization

**Recommendation**: Choose **"External"** for now (you can change later)

### Complete the OAuth Consent Screen:
1. **Step 1: App Information** ✅ (You've completed this)
2. **Step 2: Audience** (Current step)
   - Select "External" for development
   - Click "Next"
3. **Step 3: Contact Information**
   - Add your email address
   - Add support email (can be same)
   - Click "Next"
4. **Step 4: Finish**
   - Review your settings
   - Click "Create"

## Step 2: Create OAuth 2.0 Credentials

After completing the consent screen:

1. **Navigate to Credentials**:
   - In the left menu, click **"Clients"** (or go to APIs & Services > Credentials)
   - Click **"+ Create Credentials"**
   - Select **"OAuth client ID"**

2. **Configure OAuth Client**:
   - **Application type**: Select **"Web application"**
   - **Name**: Give it a name (e.g., "Better-Auth App")
   
3. **Authorized redirect URIs** (IMPORTANT):
   Add these URIs (one per line):
   ```
   http://localhost:3000/api/auth/callback/google
   https://your-domain.com/api/auth/callback/google
   ```
   
   For local development, add:
   ```
   http://localhost:3000/api/auth/callback/google
   ```

4. **Click "Create"**

5. **Save Your Credentials**:
   - You'll see a popup with:
     - **Client ID**: Copy this (looks like: `123456789-abc...googleusercontent.com`)
     - **Client Secret**: Copy this (looks like: `GOCSPX-abc...`)
   - ⚠️ **IMPORTANT**: Save these immediately - you won't see the secret again!

## Step 3: Add Credentials to Your Project

1. **Create `.env.local` file** (if not exists):
   ```bash
   cd /home/anjum/dev/better-auth
   cp .env.example .env.local
   ```

2. **Edit `.env.local`** and add your credentials:
   ```env
   GOOGLE_CLIENT_ID=your_client_id_here
   GOOGLE_CLIENT_SECRET=your_client_secret_here
   ```

3. **Add other required variables**:
   ```env
   DATABASE_URL=your_neon_postgres_url
   BETTER_AUTH_SECRET=your_32_character_secret
   BETTER_AUTH_URL=http://localhost:3000
   ```

## Step 4: Configure Test Users (If Using External Audience)

If you selected "External" audience:

1. Go to **"OAuth consent screen"** in the left menu
2. Scroll down to **"Test users"** section
3. Click **"+ Add Users"**
4. Add your Google account email(s)
5. These users can sign in during testing mode

## Step 5: Verify Setup

1. **Restart your dev server**:
   ```bash
   # Stop current server (Ctrl+C)
   npm run dev
   ```

2. **Test the login page**:
   - Navigate to `http://localhost:3000/login`
   - You should see a "Continue with Google" button (once we implement it)
   - Click it to test OAuth flow

## Important Notes

### Redirect URI Format
Better-Auth uses this callback URL pattern:
```
http://localhost:3000/api/auth/callback/google
```

Make sure this EXACT URL is in your authorized redirect URIs list.

### For Production
When deploying to Vercel or another platform:
1. Add your production URL to authorized redirect URIs:
   ```
   https://your-app.vercel.app/api/auth/callback/google
   ```
2. Update `BETTER_AUTH_URL` in your production environment variables

### Security
- Never commit `.env.local` to git (it's already in `.gitignore`)
- Keep your Client Secret secure
- Regenerate credentials if compromised

## Troubleshooting

**"Redirect URI mismatch" error**:
- Check that the redirect URI in Google Console matches exactly: `/api/auth/callback/google`
- Include the full URL: `http://localhost:3000/api/auth/callback/google`

**"Access blocked" error**:
- If using External audience, make sure your email is in the test users list
- Check that the OAuth consent screen is published (for production)

**"Invalid client" error**:
- Verify Client ID and Client Secret are correct in `.env.local`
- Make sure there are no extra spaces or quotes


