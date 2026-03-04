# Express TypeScript Boilerplate (Advanced)

A modern Express boilerplate with TypeScript, ESLint, Prettier, PostgreSQL (Prisma), Redis (Upstash), and Rate Limiting.

## Features

- **TypeScript**: Typed JavaScript for better development experience.
- **Express**: Fast, unopinionated, minimalist web framework.
- **Prisma & PostgreSQL**: Robust ORM and database management.
- **Redis (Upstash)**: High-performance caching for user sessions and rate limiting.
- **Authentication**: JWT-based auth with `register`, `login`, and `getMe`.
- **Email Verification**: OTP-based email verification using Nodemailer.
- **Rate Limiting**: Protect APIs from abuse (global and auth-specific limits).
- **ESLint & Prettier**: Code linting and formatting.
- **Security**: Helmet for basic security headers and CORS support.
- **Logging**: Morgan for HTTP request logging.

## Folder Structure

```text
src/
├── config/         # Configuration files (env variables)
├── controllers/    # Request handlers (Auth, User)
├── middlewares/    # Custom middlewares (Auth, RateLimit, Error)
├── models/         # (Optional) Database models
├── routes/         # Route definitions
├── services/       # Business logic (Email, etc.)
├── utils/          # Shared utilities (Prisma, Redis)
├── app.ts          # Express app setup
└── server.ts       # Server entry point
```

## Getting Started

### Prerequisites

- Node.js (v14+)
- PostgreSQL Database
- Upstash Redis Account
- SMTP Server (e.g., Mailtrap, Gmail)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env`:
   ```env
   PORT=5000
   DATABASE_URL="postgresql://..."
   JWT_SECRET="..."
   UPSTASH_REDIS_REST_URL="..."
   UPSTASH_REDIS_REST_TOKEN="..."
   SMTP_HOST="..."
   SMTP_PORT=587
   SMTP_USER="..."
   SMTP_PASS="..."
   ```
3. Generate Prisma Client:
   ```bash
   npx prisma generate
   ```
4. Run migrations (to set up DB):
   ```bash
   npx prisma migrate dev --name init
   ```

### Running the App

- **Development**: `npm run dev`
- **Build**: `npm run build`
- **Start**: `npm start`

### API Routes

- `POST /api/auth/register`: Register user & send OTP.
- `POST /api/auth/verify-email`: Verify email with OTP.
- `POST /api/auth/login`: Login & get JWT token.
- `GET /api/auth/me`: Get current user (Protected, Uses Redis Cache).
- `GET /health`: Health check.
