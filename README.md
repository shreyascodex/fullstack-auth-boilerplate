# 🔐 Fullstack Auth Boilerplate

A production-ready full-stack authentication boilerplate built with modern web technologies. This project provides everything needed to kickstart a secure authentication system, including registration, login, email verification, password reset, JWT authentication, protected routes, and more.

Instead of rebuilding authentication for every project, clone this repository and start building your application immediately.

---

## ✨ Features

- 🔐 Secure User Authentication
- 📧 Email Verification (OTP/Code)
- 🔑 Login & Logout
- 👤 User Registration
- 🔒 Password Hashing (bcrypt)
- 🎟 JWT Authentication
- ♻ Refresh Token Support
- 🔁 Forgot Password
- 🔑 Reset Password
- 🚪 Protected Routes
- 🍪 Secure HTTP-only Cookies
- 🛡 Authentication Middleware
- ⚡ TypeScript Support
- 🌐 REST API
- 📱 Responsive Frontend
- 🎨 Modern UI
- 📦 Clean Folder Structure
- 🚀 Production Ready
- 🧪 Easy to Extend

---

# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Vite
- React Router
- Axios
- Tailwind CSS
- React Hook Form
- Zod

## Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcrypt
- Nodemailer
- Cookie Parser
- dotenv

---

# 📂 Project Structure

```
fullstack-auth-boilerplate/

├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── types/
│   │   └── app.ts
│   │
│   └── package.json
│
├── .gitignore
├── README.md
└── LICENSE
```

---

# 🔑 Authentication Flow

```
Register
      │
      ▼
Email Verification
      │
      ▼
Login
      │
      ▼
Access Token + Refresh Token
      │
      ▼
Protected Routes
      │
      ▼
Logout
```

---

# 🔄 Password Reset Flow

```
Forgot Password
      │
      ▼
Email Verification
      │
      ▼
Reset Password
      │
      ▼
Login
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/yourusername/fullstack-auth-boilerplate.git
```

```bash
cd fullstack-auth-boilerplate
```

---

## Install Dependencies

### Client

```bash
cd client
npm install
```

### Server

```bash
cd server
npm install
```

---

## Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000

MONGODB_URI=

JWT_SECRET=

JWT_REFRESH_SECRET=

CLIENT_URL=http://localhost:5173

EMAIL_USER=

EMAIL_PASS=
```

---

## Run Development Server

### Backend

```bash
npm run dev
```

### Frontend

```bash
npm run dev
```

---

# 📡 API Routes

## Authentication

```
POST   /api/auth/register

POST   /api/auth/login

POST   /api/auth/logout

POST   /api/auth/verify-email

POST   /api/auth/resend-code

POST   /api/auth/forgot-password

POST   /api/auth/reset-password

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
