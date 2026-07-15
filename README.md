# Alan Handy Memorial Golf Tournament — Signup Site

A one-page Next.js site where teams sign up for the tournament. Submissions are
emailed to you via [Formspree](https://formspree.io) (free tier: 50 submissions/month,
no backend or API keys needed).

## 1. Hook up the signup email (~2 minutes)

1. Create a free account at https://formspree.io (sign up as **jessewicks@gmail.com**)
2. Click **New form** → name it "Golf Signups" → recipient email: **jessewicks@gmail.com**
3. Copy the endpoint URL it gives you (looks like `https://formspree.io/f/abcd1234`)
4. Put it in an env var named `NEXT_PUBLIC_FORMSPREE_ENDPOINT`:
   - **Locally:** copy `.env.example` to `.env.local` and paste the URL there
   - **On Vercel:** add the same variable under Project Settings → Environment
     Variables (or `vercel env add NEXT_PUBLIC_FORMSPREE_ENDPOINT`)

The endpoint never lives in committed code — `.env.local` is gitignored — so the
repo is safe to push to GitHub. (Note the endpoint is visible in the deployed
site's client code by design; Formspree endpoints are public-facing.)

**Test it end-to-end:** after deploying, submit the form once using
`jessewicks+test@gmail.com` as the captain email — the signup should land in
jessewicks@gmail.com within a minute (the very first one requires clicking a
one-time confirmation link Formspree emails you).

The first submission will trigger a one-time confirmation email from Formspree —
click the link in it and everything after that lands straight in your inbox.

**Until the form ID is configured**, the site is still safe to share: anyone who
tries to submit sees a friendly message telling them to call/text Derek instead.
The form also includes a hidden honeypot field (`_gotcha`) so spam bots don't
eat into Formspree's 50-submission monthly quota.

## 2. Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 3. Deploy to Vercel

```bash
npx vercel
```

or push the folder to a GitHub repo and import it at https://vercel.com/new —
no configuration needed, defaults work as-is.

## Editing event details

All event info (date, course, times, price, contact) lives in one place:
`lib/config.js`. Edit and redeploy.

## Where things are

- `app/page.jsx` — the page layout (hero, details, signup, contact, footer)
- `components/SignupForm.jsx` — the signup form + success screen
- `app/globals.css` — all styling (colors are CSS variables at the top)
- `public/logo.png` — the tournament logo
