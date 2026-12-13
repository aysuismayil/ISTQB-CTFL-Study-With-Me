# Connect the study site to Supabase

The branch is for review. Test on localhost first. The public GitHub Pages address serves main until you approve a merge.

## 1. Project and database

1. Go to [Supabase](https://supabase.com/dashboard), create a project and keep the database password in a password manager.
2. In **Connect**, find the Project URL and publishable key. This project's public values are already in [supabase-config.js](../docs/assets/js/supabase-config.js). This static site does not read Next.js environment variables.
3. In **SQL Editor → New query**, paste [schema.sql](schema.sql) and select **Run**. “Success. No rows returned” is expected. You already did this step.
4. Check **Table Editor → progress** and **Authentication → Policies**. RLS should be on and only the own_progress policy should exist. The first sign-in creates a row. The dashboard uses elevated privileges, so use the two-account test below to check isolation.

The publishable key identifies the project and is intended for browsers. It cannot grant administrator access. Signed-in requests also carry the user's session token. Postgres checks that the authenticated user owns the row both before and after a write. Anonymous clients have no table grants. Never put a database password, service_role key, secret key or Google client secret in Git, HTML, screenshots or chat.

## 2. Site and redirect addresses

In **Authentication → URL Configuration**, set **Site URL** to

    https://aysuismayil.github.io/ISTQB-CTFL-Study-With-Me/

Add these exact **Redirect URLs** and save. Keep the trailing slashes.

    https://aysuismayil.github.io/ISTQB-CTFL-Study-With-Me/
    http://localhost:8000/
    http://127.0.0.1:8000/
    http://localhost:3000/
    http://127.0.0.1:3000/

Avoid wildcard redirect URLs. Use the same hostname throughout a test. The browser builds the return address from the directory containing index.html. The app keeps its #/ routes separate from sign-in callbacks.

## 3. Email and password

1. Under **Authentication → Sign In / Providers**, allow new users, enable Email, require confirmation and set the minimum password length to 8. Leave anonymous sign-in off. Guests stay entirely in their browser.
2. **Leave both email templates unchanged for initial testing.** Use a project team email. Open the confirmation or reset link in the same browser profile and on the same device where you requested it. Supabase returns a one-time code to the site. The browser needs its locally saved verifier to finish the request. If a mail app opens another browser, request a fresh link and open it in the original browser.
3. Before public email signup, set up [custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp) with a verified sender. The built-in sender restricts recipients and has low rate limits. Keep credentials in Supabase and disable email link tracking. Google login works independently.

### Optional custom email links after SMTP setup

1. In **Authentication → Email → Templates**, edit **Confirm signup**. Use this link in the HTML body in place of the default confirmation link.

```html
<p>Welcome to Study With Me.</p>
<a href="{{ .RedirectTo }}?token_hash={{ .TokenHash }}&amp;type=email">Confirm my email</a>
```

2. Save. Edit **Reset password** with this link and save.

```html
<p>If you requested a password change, follow this link.</p>
<a href="{{ .RedirectTo }}?token_hash={{ .TokenHash }}&amp;type=recovery">Reset my password</a>
```

3. The site removes the single-use token from the address bar and waits for a button press before verification. Only confirm a request you initiated. Never share a confirmation or reset URL. While testing localhost, open the email on the computer running the server.

Supabase can mask duplicate sign-ups and unknown emails to protect account privacy. The UI gives a specific duplicate message when the API returns that error, otherwise a neutral message with login and reset options.

## 4. Google

1. Open [Google Cloud Console](https://console.cloud.google.com/). Create or select a project. In Google Auth Platform, set the app name, support email, developer contact and External audience. During testing add your Google address as a test user. Use only openid, email and profile.
2. In **Clients → Create client**, select **Web application**. For authorized JavaScript origins use https://aysuismayil.github.io and http://localhost:8000 for local testing. Origins have no path.
3. For **Authorized redirect URIs**, paste the callback shown in Supabase → Authentication → Providers → Google. For this project it is

       https://bcmeybochoaoqhfhhjnj.supabase.co/auth/v1/callback

4. Copy the Google client ID and secret directly into Supabase's Google provider settings. Enable Google and save. Leave other providers disabled. Google sends users to Supabase, which returns them to the website with a short-lived code. Stay in the same browser to complete this PKCE flow. No popup is required.
5. Test before changing the Google audience from testing to production. Complete any verification Google requires. [Google provider guide](https://supabase.com/docs/guides/auth/social-login/auth-google)

Supabase normally links identities with the same verified email automatically. Confirm that both methods show the same account and progress in your project. Unconfirmed addresses can behave differently. The app never combines accounts based only on typed email. Use password reset to add a password to a Google-only account if needed.

## 5. Try the branch before approving

Download the feature/auth-sync branch ZIP from GitHub, extract it and open a terminal at the folder containing docs. Run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

On Windows use py in place of python3. Open http://localhost:8000/ and keep the terminal running. For an archive containing index.html at its root omit --directory docs. Use HTTP for sign-in. Opening index.html directly is for guest study only. On the same computer two different browser profiles simulate separate devices. A phone's localhost points to the phone itself. For a real phone use the approved HTTPS deployment or a trusted test deployment with its exact return URL added to Supabase.

Start with the [QA checklist](../qa-docs/account-sync.md). If the guest banner stays visible, check provider settings, redirect paths and network access to cdn.jsdelivr.net and the Supabase project. Never paste access tokens into an issue.

## How progress works

- The legacy guest key remains intact until the account cache can accept the merged data. Each account has its own local key. Sign out before sharing a computer. Clearing browser data can erase pending work. Keep the page open until you see **Synced**.
- One row per user holds a versioned JSON document. A matching revision is required by the client on update. A simultaneous write causes a fresh read and merge. Separate counters avoid counting a retried attempt twice. Pre-upgrade attempts have only a total and latest date.
- Completed lessons win over missing entries. An explicit undo and reset carry timestamps. The highest percentage wins for each quiz. The latest dated score, section and lesson position win otherwise. Keep device clocks accurate. Chapter completion is derived from its lessons.
- **My Progress → Resume lesson** opens the last lesson. In-progress quiz answers and timers stay in the current tab. Finished quizzes sync. This is study tracking, not a proctored score record.
- A loaded page works offline. Loading the site or signing in for the first time needs internet. Focus, reconnect and retry timers refresh the active account. Reset while signed in affects all devices. Sign out removes the local account cache. Wait for sync first.
