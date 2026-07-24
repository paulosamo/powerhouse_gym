# APEX Fitness — Premium Interactive Gym Website

Modern multi-page gym site: marketing home, blog, secure checkout (demo), and member dashboard.

## Quick start

```bash
cd ~/apex-fitness
python3 -m http.server 8765
```

Open **http://localhost:8765**

## Pages

| URL | Description |
|-----|-------------|
| `/` | Home — hero, programs, schedule, trainers, pricing, tools |
| `/blog/` | Multi-page blog listing |
| `/blog/*.html` | 4 full articles (strength, HIIT, nutrition, recovery) |
| `/checkout.html` | Online payment / free-trial checkout (demo) |
| `/login.html` | Member login & registration |
| `/dashboard/` | Member dashboard (auth required) |

## Demo login

- **Email:** `demo@apexfitness.com`
- **Password:** `apex123`

Or create an account at `/login.html`, or complete checkout (auto-creates a session).

## Demo payments

Checkout is **demo mode** — no real charges. Use any card number (e.g. `4242 4242 4242 4242`).  
After “payment”, membership is saved in `localStorage` and you can open the dashboard.

To go live later: swap the demo form for Stripe Checkout / Payment Element and a small backend.

## Features

- Real Unsplash gym / trainer / facility photos
- Interactive class booking → saves to dashboard when logged in
- BMI, calorie tools, program quiz
- Monthly/yearly pricing → checkout with plan query params
- Dashboard: stats, bookings, progress, membership, profile
- Auth via `localStorage` (`js/auth.js`)

## Structure

```
apex-fitness/
├── index.html
├── login.html
├── checkout.html
├── blog/
├── dashboard/
├── css/styles.css
├── css/pages.css
└── js/auth.js | app.js | checkout.js | dashboard.js
```

## Notes

Photos load from Unsplash CDN (needs internet). Auth is client-side for demos only — not production-secure.
