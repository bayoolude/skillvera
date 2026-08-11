# Skillvera

Skillvera is a full-stack TypeScript application with a React frontend and an
Express API. It currently supports email/password registration, sign-in,
email verification, session handling, and sign-out through Better Auth with
MongoDB persistence and Resend delivery. The public experience includes a
course catalog and details pages, while verified learners receive an
orientation scheduler inside their focused dashboard experience.

## Tooling

| Area | Tools |
| --- | --- |
| Frontend | React 19, React Router 7, Vite 8, TypeScript 6 |
| API | Express 5, Node.js, CORS, Helmet |
| Authentication | Better Auth with the MongoDB adapter and Resend verification |
| Database | MongoDB Node.js driver and Mongoose |
| Validation and data | Zod |
| UI | Lucide React icons, CSS |
| Quality | Oxlint, Vitest, Testing Library, jsdom |
| Deployment | Vercel Functions and Vercel rewrites |

## Prerequisites

- Node.js `20.19+` or `22.12+`
- npm
- A local MongoDB instance or MongoDB Atlas connection string
- A Resend API key and verified sending domain

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the local environment file:

   ```bash
   cp .env.example .env
   ```

3. Generate a Better Auth secret and place it in `BETTER_AUTH_SECRET`:

   ```bash
   openssl rand -base64 32
   ```

4. Update `MONGODB_URI` if MongoDB is not running at the local URL from the
   example file.

5. Start the application:

   ```bash
   npm run dev
   ```

The Vite development server runs at `http://localhost:5173` and mounts the
Express application as middleware, so the frontend and API share one origin.

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string used by Better Auth and the API. |
| `BETTER_AUTH_SECRET` | Yes | High-entropy secret with at least 32 characters. |
| `BETTER_AUTH_URL` | Yes locally | Public application origin, such as `http://localhost:5173`. Set it to the stable production URL on Vercel. |
| `BETTER_AUTH_TRUSTED_ORIGINS` | Recommended | Comma-separated origins allowed by Better Auth and CORS. |
| `RESEND_API_KEY` | Yes | Resend API key used to deliver verification emails. A sending-only key is sufficient. |
| `RESEND_FROM_EMAIL` | Yes | Sender in `Name <email@domain>` format using a Resend-verified domain. |
| `ORIENTATION_MEETING_URL` | Yes for booking emails | Server-side Google Meet room included only after an orientation place is reserved. |
| `VITE_API_BASE_PATH` | Yes | Frontend API prefix. Keep this as `/api` for the current same-origin setup. |
| `CORS_ORIGIN` | No | Fallback trusted-origin list when `BETTER_AUTH_TRUSTED_ORIGINS` is absent. |

See [.env.example](.env.example) for local defaults. Environment files and
Vercel's local project metadata are ignored by Git.

## Email Verification

Create a sending-only API key in Resend, verify a domain you control, and use an
address from that domain for `RESEND_FROM_EMAIL`. Resend does not require the
individual sender address to be created after the domain is verified.

The verification flow is:

1. Sign-up creates the account and sends a one-hour verification link.
2. The user lands on `/verify-email`, where they can request another link.
3. Email/password sign-in is blocked until the address is verified.
4. Opening the verification link confirms the address, creates the session, and
   returns the user to the dashboard.
5. After verification, a separate welcome email directs the learner to choose
   an orientation group from the dashboard.
6. A successful reservation stores the learner under the selected MongoDB
   session and sends the dated Google Meet invitation with an `.ics` calendar
   attachment.

Resend's `onboarding@resend.dev` sender is useful for initial testing, but it can
only send to the email address associated with the Resend account. Use a
verified custom domain before testing with other recipients.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the frontend and API development server. |
| `npm run build` | Run Oxlint, type-check the project, and build the frontend. |
| `npm run lint` | Lint the repository with Oxlint. |
| `npm test` | Run the Vitest suite once. |
| `npm run preview` | Preview the production frontend build locally. |
| `npx vercel build --yes` | Reproduce the linked Vercel build locally. |

## Application Structure

```text
api/
  index.ts                  # Single Vercel Function entrypoint
server/
  config/                   # Origins and runtime configuration
  database/                 # Shared native MongoDB and Mongoose connections
  routes/
    auth/                   # Better Auth config, controller, and routes
    email/                  # Resend verification, welcome, and booking emails
    health/                 # Health endpoint
    hello/                  # Example API endpoint
    orientation/            # Group sessions, booking model, and API routes
  services/
    scheduler/              # Reusable calendar schedules and .ics generation
src/
  feature/auth/             # Auth client, pages, and components
  feature/calendar/         # Orientation calendar and booking client
  shared/                   # Shared hooks and API utilities
```

Vercel treats TypeScript files under `api/` as deployable functions. Keep
`api/index.ts` as the only entrypoint and add internal API modules under
`server/` so they are bundled into one Express function.

The server middleware order is intentional:

1. Helmet, CORS, and request logging
2. Better Auth routes with the untouched request body
3. `express.json()`
4. Application routes and error handling

Do not place `express.json()` before the Better Auth handler because Better Auth
needs access to the original request body.

## Calendar Scheduling

`server/services/scheduler/CalendarScheduleManager` owns calendar serialization.
It accepts one or many absolute session times and can return raw `text/calendar`
content or an email-ready `.ics` attachment. Email routes provide their domain
copy and meeting details but must not build calendar files themselves.

The current orientation email attaches an importable calendar file. A true
course-calendar subscription is a separate future endpoint that serves the
manager's raw calendar output from a stable authenticated URL so schedule
updates can reach subscribers.

## Routes

### Frontend

| Route | Purpose |
| --- | --- |
| `/` | Public landing page and course catalog. |
| `/courses/:courseId` | Public course details and orientation call-to-action. |
| `/sign-up` | Create an account with email and password. |
| `/sign-in` | Sign in with email and password. |
| `/verify-email` | Show verification status and resend the email. |
| `/dashboard` | Display the current session and provide sign-out. |
| `/calendar` | Select and reserve an authenticated group orientation session. |

### API

| Route | Purpose |
| --- | --- |
| `/health` | Deployment health check. |
| `/api/hello` | Example JSON endpoint. |
| `/api/me` | Return the current Better Auth session. |
| `/api/auth/*` | Better Auth endpoints. |
| `/api/orientation/slots` | Return live orientation capacity for the signed-in learner. |
| `/api/orientation/bookings` | Atomically reserve one orientation place and queue the invitation. |

## Vercel Deployment

Deploy the repository root as a Vite project. The checked-in `vercel.json`
routes `/api/*` and `/health` to the single Express function and sends all other
paths to the React application.

Configure these values for Production, Preview, and Development as needed:

```text
MONGODB_URI
BETTER_AUTH_SECRET
BETTER_AUTH_URL
BETTER_AUTH_TRUSTED_ORIGINS
RESEND_API_KEY
RESEND_FROM_EMAIL
ORIENTATION_MEETING_URL
VITE_API_BASE_PATH=/api
```

Use the stable production domain for both `BETTER_AUTH_URL` and the production
entry in `BETTER_AUTH_TRUSTED_ORIGINS`. Before pushing deployment changes, run:

```bash
npm run build
npm test
npx vercel build --yes
```
