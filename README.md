# shiftro-frontend

React frontend for the Shiftro edtech platform. Single-page application built with Vite, React 18, React Router, and Tailwind CSS. Talks to `shiftro-auth-service` (REST on :5001) and `shiftro-course-service` (REST on :5002).

## Design

- **Aesthetic**: editorial minimalism — deep ink, warm cream, single ochre accent.
- **Typography**: Fraunces (display serif) + Geist (sans) + JetBrains Mono. Loaded from Google Fonts.
- **No generic AI "SaaS gradient" aesthetic.** Flat surfaces, strong typography, deliberate asymmetry.

## Tech stack

- React 18 + Vite 5
- React Router v6 for routing
- Tailwind CSS 3 with custom color palette and typography utilities
- Axios for API calls
- React Context + localStorage for auth state

## Routes

| Path                  | Access          | Description                                  |
|-----------------------|-----------------|----------------------------------------------|
| `/`                   | Public          | Landing page                                 |
| `/courses`            | Public          | Course catalog with filters                  |
| `/courses/:slug`      | Public          | Course detail + cohort enrollment            |
| `/about`              | Public          | About Shiftro                                |
| `/contact`            | Public          | Contact form                                 |
| `/login`              | Public          | Login                                        |
| `/signup`             | Public          | Create account                               |
| `/dashboard`          | Authenticated   | Student's enrollments                        |
| `/admin`              | Admin role only | Manage courses & cohorts                     |

Protected routes redirect unauthenticated users to `/login`, preserving the intended destination.

## Project structure

```
shiftro-frontend/
├── public/
│   └── favicon.svg
├── src/
│   ├── api/
│   │   ├── authApi.js         # Axios client for auth-service
│   │   └── courseApi.js       # Axios client for course-service
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── CourseCard.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx    # Global auth state
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Courses.jsx
│   │   ├── CourseDetail.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Admin.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── utils/
│   │   └── format.js          # Date & currency formatters
│   ├── App.jsx                # Top-level routes
│   ├── main.jsx               # Entry
│   └── index.css              # Tailwind + globals
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── .env.example
└── README.md
```

## Prerequisites

- Node.js 18+
- Both backend services running:
  - `shiftro-auth-service` on `http://localhost:5001`
  - `shiftro-course-service` on `http://localhost:5002`

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
# Defaults point to localhost:5001 and localhost:5002.
# Change if your backends run elsewhere.
```

### 3. Start the dev server

```bash
npm run dev
```

Open http://localhost:5173

## First-run workflow (what to do after starting the app)

1. **Sign up** as a regular user from `/signup`. This creates a `student` account.
2. **Promote yourself to admin** by running this against the auth-service database:
   ```sql
   UPDATE users SET role = 'admin' WHERE email = 'you@example.com';
   ```
3. **Log out and log back in** to refresh your session with the admin role.
4. Visit `/admin` to create your first course and cohort.
5. Publish the course — it now appears on `/courses`.
6. Log out, sign up as a test student, browse `/courses`, click a course, reserve a seat. Visit `/dashboard` to see it.

## Build for production

```bash
npm run build
```

Outputs to `dist/`. The `dist/` folder is a static bundle that can be served from any static host (S3 + CloudFront, Netlify, Vercel, nginx, etc.).

```bash
npm run preview
```

Serves the production build locally for verification.

## Environment variables

| Variable               | Default                          | Purpose                               |
|------------------------|----------------------------------|---------------------------------------|
| `VITE_AUTH_API_URL`    | `http://localhost:5001/api`      | Base URL of shiftro-auth-service      |
| `VITE_COURSE_API_URL`  | `http://localhost:5002/api`      | Base URL of shiftro-course-service    |

> Vite only exposes env vars prefixed with `VITE_` to the client.

## Design tokens (for reference when extending)

| Token         | Value            | Usage                                   |
|---------------|------------------|-----------------------------------------|
| `ink-900`     | `#0a0907`        | Primary text, buttons                   |
| `ink-700`     | `#1c1a16`        | Headings                                |
| `ink-500`     | `#3f3a2f`        | Body text                               |
| `cream-50`    | `#fdfbf6`        | Page background                         |
| `cream-100`   | `#f9f4e8`        | Section backgrounds, card accents       |
| `ochre-500`   | `#c9883a`        | Accent, highlights, interactive states  |

## Future work (post-v1)

- Optimistic UI on enrollment actions
- Skeleton loaders instead of "Loading…" text
- Form validation with a library (react-hook-form + zod)
- Profile edit page
- Password reset flow
- Email verification banner
- Instructor-specific public pages
- Toast notifications (instead of alerts)

## License

MIT
