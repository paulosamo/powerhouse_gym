<p align="center">
  <img src="docs/banner.svg" alt="Powerhouse Gym — forge your strongest self. By Paul Osamo." width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/APEX%20Fitness-Gym%20website-6d28d9?style=for-the-badge" alt="APEX Fitness">
  <img src="https://img.shields.io/badge/Stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JavaScript-ff2d95?style=for-the-badge" alt="HTML, CSS, and JavaScript">
  <img src="https://img.shields.io/badge/Demo-Static%20front%20end-111111?style=for-the-badge" alt="Static front end">
  <img src="https://img.shields.io/badge/By-Paul%20Osamo-7c5cff?style=for-the-badge" alt="By Paul Osamo">
</p>

<p align="center">
  <a href="https://paulosamo.vercel.app">Portfolio</a>
  ·
  <a href="https://github.com/paulosamo">GitHub</a>
</p>

<p align="center">
  Powerhouse Gym is a multi-page APEX Fitness site for browsing programs,<br>
  booking classes, comparing memberships, and managing a demo member account.<br>
  The front end is HTML, CSS, and vanilla JavaScript, with session data stored in the browser.
</p>

<p align="center">
  <em>Memberships, trainers, and payments on the site are demonstration content. Checkout does not charge a real card.</em>
</p>

<p align="center">
  <img src="docs/screenshots/hero-devices.png" alt="APEX Fitness homepage on desktop in a browser frame, beside the same page on mobile" width="100%">
</p>

## Features

<table>
  <tr>
    <td align="center" width="33%">
      <strong>🏋️ Programs and coaches</strong><br>
      Strength Forge, HIIT Inferno, Combat Lab, Mobility &amp; Flow, Endurance Engine, and Fuel Protocol, plus trainer cards and session booking.
    </td>
    <td align="center" width="33%">
      <strong>📅 Class schedule</strong><br>
      Weekly day tabs, type filters, remaining spots, booking, and a waitlist when a class is full.
    </td>
    <td align="center" width="33%">
      <strong>🧮 Training tools</strong><br>
      BMI calculator, daily calorie estimator, and a four-question program-matching quiz.
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>💳 Memberships</strong><br>
      Starter, Athlete, and Elite plans with a monthly or yearly toggle. The selected plan carries into checkout.
    </td>
    <td align="center">
      <strong>🧾 Demo checkout</strong><br>
      Card, PayPal, and Apple Pay flows. After the demo payment, membership details stay in <code>localStorage</code>.
    </td>
    <td align="center">
      <strong>👤 Member desk</strong><br>
      Login, registration, and a dashboard for stats, bookings, progress, membership, and profile.
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>📰 Training blog</strong><br>
      Four coach articles covering strength, HIIT, nutrition, and recovery.
    </td>
    <td align="center">
      <strong>📱 Responsive layout</strong><br>
      Marketing pages, login, checkout, and the dashboard adapt for desktop and mobile.
    </td>
    <td align="center">
      <strong>✉️ Contact and FAQ</strong><br>
      Homepage contact form, FAQ, transformations, and testimonials for the APEX studio story.
    </td>
  </tr>
</table>

## Screenshots

Desktop and mobile captures of the local site.

| Home (desktop) | Home (mobile) |
| --- | --- |
| ![APEX Fitness homepage on desktop](docs/screenshots/home-desktop.png) | ![APEX Fitness homepage on mobile](docs/screenshots/home-mobile.png) |

| Class schedule (desktop) | Blog (mobile) |
| --- | --- |
| ![Weekly class schedule on desktop](docs/screenshots/schedule-desktop.png) | ![APEX Journal blog listing on mobile](docs/screenshots/blog-mobile.png) |

| Membership pricing (desktop) | Member login (mobile) |
| --- | --- |
| ![Starter, Athlete, and Elite membership pricing on desktop](docs/screenshots/pricing-desktop.png) | ![Member login on mobile](docs/screenshots/login-mobile.png) |

| Member dashboard (desktop) | Member dashboard (mobile) |
| --- | --- |
| ![Member dashboard overview on desktop](docs/screenshots/dashboard-desktop.png) | ![Member dashboard overview on mobile](docs/screenshots/dashboard-mobile.png) |

Additional views: [blog](docs/screenshots/blog-desktop.png), [login](docs/screenshots/login-desktop.png), and [checkout](docs/screenshots/checkout-desktop.png).

## Tech stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js" alt="HTML, CSS, and JavaScript">
</p>

The site is plain HTML, CSS, and JavaScript. There is no build step, framework, or backend. Photos load from Unsplash, and type from Google Fonts (Inter and Bebas Neue). Demo accounts, sessions, and bookings stay in `localStorage`.

## Pages

| Path | Description |
| --- | --- |
| `/` | Home: hero, programs, schedule, trainers, pricing, tools, FAQ, and contact |
| `/blog/` | Blog listing |
| `/blog/*.html` | Strength, HIIT, nutrition, and recovery articles |
| `/checkout.html` | Demo membership checkout |
| `/login.html` | Member login and registration |
| `/dashboard/` | Member dashboard (login required) |

## Project structure

```text
powerhouse_gym/
├── index.html              Home page, programs, schedule, pricing, and tools
├── login.html              Member login and registration
├── checkout.html           Demo membership checkout
├── blog/                   Journal listing and four training articles
├── dashboard/              Member overview, bookings, progress, and profile
├── css/
│   ├── styles.css          Shared layout, colour, and homepage rules
│   └── pages.css           Blog, checkout, login, and dashboard rules
├── js/
│   ├── app.js              Homepage interactions, schedule, and tools
│   ├── auth.js             Demo accounts and sessions in localStorage
│   ├── checkout.js         Demo payment flow
│   └── dashboard.js        Member dashboard behaviour
└── docs/
    ├── banner.svg          Profile and README banner
    ├── social-preview.png  Repository social preview
    └── screenshots/        Local-site captures used in this README
```

<details>
<summary><strong>Getting started</strong></summary>

Clone the repository and serve the folder over HTTP. Opening `index.html` as a `file://` URL can block some browser features, so a local server is the reliable option.

```bash
git clone https://github.com/paulosamo/powerhouse_gym.git
cd powerhouse_gym
python3 -m http.server 8765
```

Then open [http://localhost:8765](http://localhost:8765).

Any static server works, including:

```bash
npx --yes serve -l 8765
```

No environment variables or install step are required. Photos load from the Unsplash CDN, so the first visit needs an internet connection.

### Demo login

- **Email:** `demo@apexfitness.com`
- **Password:** `apex123`

You can also register on `/login.html`, or complete checkout to create a session automatically.

### Demo payments

Checkout is a front-end demo. Use any card number, such as `4242 4242 4242 4242`. After payment, membership details are saved in `localStorage` and the dashboard becomes available.

Authentication is client-side and intended for demos only.

</details>

---

<p align="center">
  Built by <a href="https://paulosamo.vercel.app"><strong>Paul Osamo</strong></a><br>
  Paul Nyariki · Android &amp; web developer · Kenya<br>
  <a href="https://github.com/paulosamo">github.com/paulosamo</a>
</p>
