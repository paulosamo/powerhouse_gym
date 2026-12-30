# APEX Fitness

APEX Fitness is a multi-page gym website for browsing programs, booking classes, comparing memberships, and managing a demo member account. The site is a static front end: HTML, CSS, and vanilla JavaScript, with session data stored in the browser.

![Homepage on desktop](docs/screenshots/home-desktop.png)

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Homepage hero on desktop](docs/screenshots/home-desktop.png) | ![Homepage hero on mobile](docs/screenshots/home-mobile.png) |
| ![Class schedule on desktop](docs/screenshots/schedule-desktop.png) | ![Blog listing on mobile](docs/screenshots/blog-mobile.png) |
| ![Membership pricing on desktop](docs/screenshots/pricing-desktop.png) | ![Member login on mobile](docs/screenshots/login-mobile.png) |
| ![Member dashboard on desktop](docs/screenshots/dashboard-desktop.png) | ![Member dashboard on mobile](docs/screenshots/dashboard-mobile.png) |

Additional views: [blog](docs/screenshots/blog-desktop.png), [login](docs/screenshots/login-desktop.png), and [checkout](docs/screenshots/checkout-desktop.png).

## Features

- Marketing homepage with programs, trainers, transformations, testimonials, FAQ, and contact
- Weekly class schedule with day tabs, type filters, booking, and waitlist
- BMI calculator, calorie estimator, and program-matching quiz
- Monthly and yearly membership pricing that carries the selected plan into checkout
- Demo checkout with card, PayPal, and Apple Pay flows (no real charges)
- Member login, registration, and a dashboard for stats, bookings, progress, and profile
- Four-article training blog covering strength, HIIT, nutrition, and recovery
- Responsive layout for desktop and mobile

## Tech stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

| Layer | Choice |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | Custom CSS (`css/styles.css`, `css/pages.css`) |
| Behavior | Vanilla JavaScript (`js/app.js`, `js/auth.js`, `js/checkout.js`, `js/dashboard.js`) |
| Persistence | `localStorage` for demo accounts, sessions, and bookings |
| Media | Unsplash photos and Google Fonts (Inter, Bebas Neue) |
| Hosting | Any static file server |

## Pages

| Path | Description |
| --- | --- |
| `/` | Home: hero, programs, schedule, trainers, pricing, and tools |
| `/blog/` | Blog listing |
| `/blog/*.html` | Strength, HIIT, nutrition, and recovery articles |
| `/checkout.html` | Demo membership checkout |
| `/login.html` | Member login and registration |
| `/dashboard/` | Member dashboard (login required) |

## Run locally

No install or build step is required. From the repository root:

```bash
python3 -m http.server 8765
```

Then open [http://localhost:8765](http://localhost:8765).

Any static server works, for example:

```bash
npx --yes serve -l 8765
```

Photos load from the Unsplash CDN, so the first visit needs an internet connection.

### Demo login

- **Email:** `demo@apexfitness.com`
- **Password:** `apex123`

You can also register on `/login.html`, or complete checkout to create a session automatically.

### Demo payments

Checkout is a front-end demo. Use any card number, such as `4242 4242 4242 4242`. After payment, membership details are saved in `localStorage` and the dashboard becomes available.

Authentication is client-side and intended for demos only.

## Project structure

```
powerhouse_gym/
├── index.html
├── login.html
├── checkout.html
├── blog/
├── dashboard/
├── css/
├── js/
└── docs/screenshots/
```

## Author

Built by [paul osamo](https://paulosamo.github.io).
