# ⚡ TaskFlow — Scalable REST API with JWT Auth & RBAC

A full-stack project featuring a secure Node.js/Express backend with SQLite, JWT authentication, role-based access control, and a React frontend.

---

## 📁 Project Structure

```
taskflow/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js       # SQLite connection & schema init
│   │   │   ├── initDb.js         # DB init script
│   │   │   └── swagger.yaml      # OpenAPI 3.0 documentation
│   │   ├── controllers/
│   │   │   ├── authController.js # register, login, profile
│   │   │   ├── taskController.js # CRUD for tasks
│   │   │   └── adminController.js# admin-only actions
│   │   ├── middleware/
│   │   │   ├── auth.js           # JWT verify + role guard
│   │   │   ├── errorHandler.js   # Global error handling
│   │   │   └── validate.js       # express-validator helper
│   │   ├── models/
│   │   │   ├── userModel.js      # User DB queries
│   │   │   └── taskModel.js      # Task DB queries
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── taskRoutes.js
│   │   │   └── adminRoutes.js
│   │   ├── utils/
│   │   │   ├── jwt.js            # Token sign/verify
│   │   │   └── response.js       # Consistent response helpers
│   │   ├── validators/
│   │   │   ├── authValidators.js
│   │   │   └── taskValidators.js
│   │   └── server.js             # Express app entry point
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── TaskCard.js
    │   │   ├── TaskModal.js
    │   │   └── Toast.js
    │   ├── context/
    │   │   └── AuthContext.js    # Auth state + login/register/logout
    │   ├── pages/
    │   │   ├── AuthPage.js       # Login + Register
    │   │   ├── Dashboard.js      # Main task manager
    │   │   └── AdminPanel.js     # Admin users & stats
    │   ├── services/
    │   │   └── api.js            # Axios instance + all API calls
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── .gitignore
    └── package.json
```

---

## 🚀 How to Run

### Prerequisites
- Node.js v18+ installed
- npm installed

---

### 1. Clone / set up the project

```bash
# If you cloned from GitHub:
git clone <your-repo-url>
cd taskflow
```

---

### 2. Set up the Backend

```bash
cd backend
npm install
```

The `.env` file is already provided. You can edit the `JWT_SECRET` for production:
```
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
DB_PATH=./database.sqlite
```

Start the backend:
```bash
npm run dev       # Development (auto-restarts with nodemon)
# OR
npm start         # Production
```

Backend runs at: **http://localhost:5000**
Swagger docs at: **http://localhost:5000/api/docs**

---

### 3. Set up the Frontend

Open a **new terminal**:
```bash
cd frontend
npm install
npm start
```

Frontend runs at: **http://localhost:3000**

---

## 🔑 API Endpoints (v1)

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/auth/register` | Public | Register user |
| POST | `/api/v1/auth/login` | Public | Login + get JWT |
| GET | `/api/v1/auth/profile` | JWT | Get own profile |

### Tasks
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/tasks` | JWT | List tasks (own / all for admin) |
| POST | `/api/v1/tasks` | JWT | Create task |
| GET | `/api/v1/tasks/:id` | JWT | Get task by ID |
| PUT | `/api/v1/tasks/:id` | JWT | Update task |
| DELETE | `/api/v1/tasks/:id` | JWT | Delete task |

### Admin (role: admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/admin/stats` | Platform stats |
| GET | `/api/v1/admin/users` | All users |
| GET | `/api/v1/admin/users/:id` | User by ID |
| DELETE | `/api/v1/admin/users/:id` | Delete user |

---

## 🛡️ Security Features

- Passwords hashed with **bcryptjs** (12 salt rounds)
- **JWT** access tokens (configurable expiry)
- **Helmet.js** for HTTP security headers
- **Rate limiting** — 200 req/15min global, 20 req/15min on auth
- **express-validator** for input sanitization & validation
- CORS restricted to known frontend origins
- SQL injection prevented via prepared statements (better-sqlite3)

---

## 📖 API Documentation

Interactive Swagger UI: **http://localhost:5000/api/docs**

---

## 📈 Scalability Note

See `SCALABILITY.md` for a full breakdown of how this project is designed to scale.