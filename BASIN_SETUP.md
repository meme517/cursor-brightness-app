## Contact Form Setup (Basin.io)

We switched the contact form to use [Basin](https://www.usebasin.com/) instead of EmailJS. Basin is a drop-in form backend: your form sends a POST request to a unique Basin URL, and Basin forwards submissions to your email inbox (and optional Slack, webhooks, etc.).

Follow these steps to get it working with your Gmail account (`uwedhiane@gmail.com`).

### 1. Create a Basin Account
1. Go to https://www.usebasin.com/
2. Sign up with your Google account (use `uwedhiane@gmail.com`) or with email/password
3. Verify your email if prompted

### 2. Create a New Form Endpoint
1. In the Basin dashboard click **“New Form”**
2. Give it a name, e.g. `Portfolio Contact`
3. Click **“Create Form”**
4. Copy the generated endpoint URL — it looks like `https://usebasin.com/f/abcdef123456`

### 3. Configure Notifications
1. In the form’s **Settings → Notifications**, enable “Email notifications”
2. Add `uwedhiane@gmail.com` as the recipient (it may be pre-filled)
3. Optional: enable spam protection (honeypot/recaptcha) if you want

### 4. Add Endpoint to Your Project
1. In the project root (`C:\project_react\cursor-brightness-app`), create a file named `.env` if it doesn’t exist
2. Add this line (replace the URL with your Basin endpoint):
   ```
   VITE_BASIN_ENDPOINT=https://usebasin.com/f/abcdef123456
   ```
3. Save the file and restart your dev server (`Ctrl+C`, then `npm run dev`) so Vite picks up the new env var

### 5. Test the Form
1. Run `npm run dev`
2. Open the site, go to the Contact section
3. Submit a test message
4. Check the Basin dashboard and your Gmail inbox to confirm the message arrived

### Troubleshooting
- **“Contact endpoint is not configured” error:** The `VITE_BASIN_ENDPOINT` variable is missing. Ensure `.env` is in the project root and the dev server has been restarted.
- **Submission fails with Basin error:** Open DevTools → Network tab, check the POST request. Make sure you copied the endpoint correctly and that the form still exists in Basin.
- **Emails not received:** Verify notifications are enabled in Basin, check spam folder, and confirm you haven’t exceeded any Basin limits (free plan allows 100 submissions per month).

That’s it! No backend required—just Basin’s endpoint. Feel free to upgrade to a paid Basin plan later for custom domains, file uploads, spam filtering, etc.

