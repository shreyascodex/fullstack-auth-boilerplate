# Fullstack Auth Boilerplate

This project is a full-stack authentication starter built with React, TypeScript, Vite, Express, Prisma, PostgreSQL, JWT, and bcrypt. It includes a clean auth flow for registration, email verification, login, protected dashboard access, password recovery, and secure session handling.

---

## Tech stack

### Frontend
- React
- TypeScript
- Vite
- React Router
- Axios
- Tailwind CSS
- React Hook Form
- Zod

### Backend
- Node.js
- Express
- TypeScript
- PostgreSQL
- Prisma
- JWT
- bcrypt
- dotenv

---

## Project structure

```bash
fullstack-auth-boilerplate/
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.*
├── server/
│   ├── prisma/
│   ├── src/
│   ├── .env
│   ├── .env.example
│   └── package.json
├── .gitignore
├── README.md
└── LICENSE
```

---

## Features

- User registration
- Login and logout
- JWT-protected routes
- Protected dashboard
- Email verification flow
- Forgot password flow
- Reset password flow
- Prisma + PostgreSQL storage
- Safe user responses without password hashes
- Centralized error handling
- Clean frontend auth context
- Responsive auth UI

---

## Installation

From the root of the project:

```bash
git clone <your-repo-url>
cd fullstack-auth-boilerplate
```

Then install dependencies in both apps:

```bash
cd client && npm install
cd ../server && npm install
```

---

## Environment variables

Create a server environment file using the example:

```bash
cd server
cp .env.example .env
```

Example values:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/fullstack_auth_boilerplate?schema=public"
JWT_SECRET="your-very-long-secret-key"
CLIENT_URL="http://localhost:5173"
PORT=5000
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@example.com"
SMTP_PASSWORD="your-app-password"
MAIL_FROM="Your App <your-email@example.com>"
```

Do not commit the real `.env` file.

The SMTP variables are required for verification and password-reset emails. For Gmail, use a Google app password rather than your normal account password. The API only includes the code in non-production responses to make local development easier.

---

## Database setup

Make sure PostgreSQL is running locally and the database exists.

```sql
CREATE DATABASE fullstack_auth_boilerplate;
```

Then run:

```bash
cd server
npx prisma generate
npx prisma migrate dev --name init
```

---

## Prisma commands

```bash
cd server
npx prisma generate
npx prisma migrate dev
npx prisma studio
```

---

## Running the app

### Backend

```bash
cd server
npm run dev
```

### Frontend

```bash
cd client
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend runs on `http://localhost:5000`.

---

## API endpoints

```http
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/me
POST /api/auth/verify-email
POST /api/auth/forgot-password
POST /api/auth/verify-code
POST /api/auth/reset-password
```

---

## Authentication flow

1. User registers with name, email, and password.
2. Server hashes the password and stores the user in PostgreSQL.
3. A verification code is generated for email verification.
4. User verifies the email with the code.
5. User logs in with email and password.
6. Server issues a JWT token.
7. The frontend stores the token and fetches the authenticated user.
8. Protected routes only render for logged-in users.
9. User can reset password using the forgot-reset flow.

---

## Future improvements

- Add email sending via SMTP or a real mail provider.
- Add refresh tokens for longer sessions.
- Add role-based authorization.
- Add tests for backend routes and frontend flows.
- Add password strength indicators.
- Add account deletion and profile editing.

---

## Notes

This project is intentionally simple and readable so it is easy to understand and extend. The architecture is structured so you can build your own application on top of it without rewriting the auth foundation.

---

## Exact setup commands

From the server folder:

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

Then from a second terminal:

```bash
cd client
npm install
npm run dev
```

---

## Git commands

```bash
git add .
git commit -m "Build fullstack auth boilerplate"
git push origin main
```

POST   /api/auth/refresh-token

GET    /api/auth/me
```

---

# 🔒 Security

- Password hashing using bcrypt
- JWT Authentication
- HTTP-only Cookies
- Secure Token Storage
- Input Validation
- Environment Variables
- Protected Routes
- Email Verification
- Password Reset Tokens
- CORS Configuration
- Error Handling
- Rate Limiting Ready

---

# 📸 Screens

- Login
- Register
- Verify Email
- Forgot Password
- Reset Password
- Dashboard
- Profile

---

# 🎯 Perfect For

- SaaS Applications
- Dashboards
- Admin Panels
- Portfolio Projects
- Startup MVPs
- Client Projects
- Learning Authentication
- Production Applications

---

# 📈 Future Improvements

- Google OAuth
- GitHub OAuth
- Two-Factor Authentication (2FA)
- Session Management
- Role-Based Access Control (RBAC)
- Permissions System
- Multi-Factor Authentication
- User Activity Logs
- Account Deletion
- Email Templates
- Docker Support
- CI/CD
- Testing

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Push your branch
5. Open a Pull Request

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates future improvements.

---

# 📄 License

This project is licensed under the MIT License.
