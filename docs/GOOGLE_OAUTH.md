# Google OAuth — show “LiquidWords” on the sign-in screen

Google sign-in is handled by **Supabase Auth**. The name users see on Google’s page is set in **Google Cloud Console**, not in this repo.

## Step 1: Set the app name to LiquidWords (required)

1. Open [Google Cloud Console → OAuth consent screen](https://console.cloud.google.com/apis/credentials/consent).
2. Choose your project (the one with your OAuth client).
3. If asked, set **User type** to **External** (for testing) or **Internal** (Google Workspace only).
4. On the **OAuth consent screen** form, set:

   | Field | Value |
   |-------|--------|
   | **App name** | `LiquidWords` |
   | **User support email** | Your email |
   | **Application home page** | `http://localhost:3000` |
   | **Authorized domains** | `localhost` (dev). Add your real domain when you deploy. |

5. Click **Save and continue** through Scopes and Test users (add your Gmail under **Test users** if the app is in “Testing”).
6. **Save**.

After this, Google should show **“Sign in to continue to LiquidWords”** or **“LiquidWords”** at the top instead of a generic name.

> The line **“continue to ozziddctoirkxhknsknm.supabase.co”** can still appear in testing because OAuth redirects through Supabase. That is normal for local dev. It changes when you use a [custom auth domain](https://supabase.com/docs/guides/platform/custom-domains) or your production domain.

## Step 2: Google OAuth client (redirect URI)

1. [Google Cloud → Credentials](https://console.cloud.google.com/apis/credentials)
2. Open your **OAuth 2.0 Client ID** (Web application).
3. Under **Authorized redirect URIs**, add:

   ```
   https://ozziddctoirkxhknsknm.supabase.co/auth/v1/callback
   ```

4. Save.

**Client ID (public):**  
`986135691882-8r5nf2t7ijan9lmjkl0mkuglof17asfp.apps.googleusercontent.com`

## Step 3: Supabase — enable Google

1. [Authentication → Providers → Google](https://supabase.com/dashboard/project/ozziddctoirkxhknsknm/auth/providers?provider=Google)
2. Enable **Google**.
3. Paste **Client ID** and **Client secret** from Google Cloud.
4. Save.

## Step 4: Supabase — URL configuration

[Authentication → URL configuration](https://supabase.com/dashboard/project/ozziddctoirkxhknsknm/auth/url-configuration)

| Setting | Value |
|---------|--------|
| **Site URL** | `http://localhost:3000` |
| **Redirect URLs** | `http://localhost:3000/auth/callback` |
| | `http://localhost:3000/auth/callback?next=/dashboard` |

## Step 5: Supabase — project name (optional)

[Project Settings → General](https://supabase.com/dashboard/project/ozziddctoirkxhknsknm/settings/general)

- **Project name:** `LiquidWords`

## Test

1. `npm run dev`
2. Open http://localhost:3000/login
3. Click **Sign in with Google**
4. Confirm the Google page shows **LiquidWords**

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Still shows old name | Wait a few minutes; clear browser cache; use incognito |
| “App is in testing” | Add your Gmail under OAuth consent screen → **Test users** |
| Button does nothing | Enable Google in Supabase; check redirect URLs above |
| Error after Google | Add exact callback URLs in Supabase URL configuration |

**Never** commit the Google **Client secret** — only store it in Supabase.
