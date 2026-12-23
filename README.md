# SayHi

**SayHi** is a full-stack messaging application built with the MERN stack (MongoDB, Express 5, React 19, Node.js), Tailwind CSS, daisyUI, Zustand, JWT cookie authentication, and Cloudinary media uploads.

> **Status:** Work in progress. The backend REST API for authentication and messaging is scaffolded, and the frontend sign-up view and auth check flow are in place. Real-time Socket.io integration and the remaining UI pages are still under development.

---

## Tech Stack

### Backend
- **Runtime & Framework:** Node.js (ES Modules), Express 5
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens (`jsonwebtoken`) stored in HTTP-only cookies + `bcryptjs` password hashing
- **Media Storage:** Cloudinary (`cloudinary`)
- **Real-time (installed, not yet wired up):** Socket.io (`socket.io`)
- **Other:** `cors`, `cookie-parser`, `dotenv`, `nodemon`

### Frontend
- **Framework:** React 19 + Vite 8
- **Routing:** React Router v7
- **State Management:** Zustand
- **Styling:** Tailwind CSS v4 + daisyUI v5
- **HTTP Client:** Axios (configured with `withCredentials: true`)
- **UI & Feedback:** Lucide React (`lucide-react`), React Hot Toast (`react-hot-toast`)

---

## Project Structure

```text
SayHi/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── auth.controller.js      # Signup, login, logout, profile update, auth check
│   │   │   └── message.controller.js   # Sidebar users, conversation history, send message
│   │   ├── lib/
│   │   │   ├── cloudinary.js           # Cloudinary SDK configuration
│   │   │   ├── db.js                   # MongoDB connection helper
│   │   │   └── utils.js                # JWT token generation & cookie setup
│   │   ├── middlewares/
│   │   │   └── auth.middleware.js      # protectRoute JWT cookie verification
│   │   ├── models/
│   │   │   ├── message.model.js        # Message schema (senderId, receiverId, text, image)
│   │   │   └── user.model.js           # User schema (email, fullName, password, profilePic)
│   │   ├── routes/
│   │   │   ├── auth.route.js           # /api/auth routes
│   │   │   └── message.route.js        # /api/message routes
│   │   ├── seeds/                      # Seed directory (currently empty)
│   │   └── index.js                    # Express server entry point
│   └── package.json
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── AuthImagePattern.jsx    # Decorative auth page panel
    │   │   └── Navbar.jsx              # Placeholder
    │   ├── lib/
    │   │   └── axios.js                # Preconfigured Axios instance
    │   ├── pages/
    │   │   ├── HomePage.jsx            # Placeholder
    │   │   ├── LoginPage.jsx           # Placeholder
    │   │   ├── ProfilePage.jsx         # Placeholder
    │   │   ├── SettingsPage.jsx        # Placeholder
    │   │   └── SignUpPage.jsx          # Sign-up form UI with validation
    │   ├── store/
    │   │   └── useAuthStore.js         # Zustand auth store (checkAuth implemented)
    │   ├── App.jsx                     # Route guards and app layout
    │   ├── index.css                   # Tailwind + daisyUI setup
    │   └── main.jsx                    # React entry point
    └── package.json
```

---

## Features & Current Status

### Implemented
- **Backend Authentication API** (`/api/auth`):
  - User registration with `bcryptjs` password hashing and validation (minimum 6-character password, duplicate email check).
  - User login and logout via HTTP-only JWT cookies (`sameSite: "strict"`, 30-day expiry).
  - Profile picture upload via Cloudinary.
  - Session check endpoint protected by `protectRoute` middleware.
- **Backend Messaging API** (`/api/message`):
  - Mongoose `Message` model referencing `User` documents.
  - Protected endpoints to fetch sidebar users, fetch conversation messages, and send text/image messages.
- **Frontend Foundation**:
  - Route protection in `App.jsx` based on auth state.
  - `checkAuth` action in `useAuthStore.js`.
  - Complete sign-up page UI (`SignUpPage.jsx`) with client-side validation, password visibility toggle, and toast notifications.
  - Decorative side panel component (`AuthImagePattern.jsx`).

### Planned / In Progress
- Wire up `signup`, `login`, `logout`, and `updateProfile` actions in `useAuthStore.js`.
- Build out `LoginPage`, `HomePage` (chat sidebar & message thread), `ProfilePage`, `SettingsPage`, and `Navbar`.
- Integrate Socket.io on the backend and frontend for real-time messaging and online user status.
- Known issues to address in the backend:
  - `message.controller.js`: `getMessages` returns an undefined variable (`filteredUsers`) instead of `messages`, and `sendMessage` invokes `uploadResponse.secure_url()` as a function instead of reading the `secure_url` property.
  - `auth.controller.js`: `signup` error handler uses `res.send(500).json(...)` instead of `res.status(500).json(...)`.
  - `auth.middleware.js`: error handler returns HTTP `501` instead of `500`.
  - `utils.js`: cookie `secure` flag is currently hardcoded to `false` for local development.

---

## API Reference

Base URL: `http://localhost:5001/api`

### Authentication (`/api/auth`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/signup` | Public | Register a new user (`fullName`, `email`, `password`) |
| `POST` | `/login` | Public | Authenticate user and set JWT cookie (`email`, `password`) |
| `POST` | `/logout` | Public | Clear the JWT cookie |
| `PUT` | `/update-profile` | Protected | Upload/update `profilePic` via Cloudinary |
| `GET` | `/check` | Protected | Verify JWT cookie and return the current user |

### Messaging (`/api/message`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/users` | Protected | Get all users except the currently logged-in user |
| `GET` | `/:id` | Protected | Fetch conversation messages with user `:id` |
| `POST` | `/send/:id` | Protected | Send a `text` and/or `image` message to user `:id` |

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- A [MongoDB](https://www.mongodb.com/) connection string
- A [Cloudinary](https://cloudinary.com/) account (for profile picture and message image uploads)

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd SayHi
```

### 2. Configure Backend Environment Variables
Create `backend/.env` with the following variables (note: `port` is lowercase to match `process.env.port` in `backend/src/index.js`):

```env
MONGODB=<your_mongodb_connection_uri>
port=5001
JWT_SECRET=<your_jwt_secret>
NODE_ENV=development
CLOUD_NAME=<your_cloudinary_cloud_name>
CLOUD_API_KEY=<your_cloudinary_api_key>
CLOUD_API_SECRET=<your_cloudinary_api_secret>
```

> **Note:** The frontend Axios instance points to `http://localhost:5001/api`, and backend CORS allows `http://localhost:5173`. Keep `port=5001` for local development unless you update both values.

### 3. Install Dependencies & Run

**Backend** (from `SayHi/backend`):
```bash
npm install
npm run dev
```

**Frontend** (from `SayHi/frontend`, in a second terminal):
```bash
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and connects to the backend on `http://localhost:5001`.

### Available Scripts

| Directory | Command | Description |
| :--- | :--- | :--- |
| `backend/` | `npm run dev` | Start the Express server with `nodemon` |
| `frontend/` | `npm run dev` | Start the Vite development server |
| `frontend/` | `npm run build` | Build the frontend for production |
| `frontend/` | `npm run lint` | Run ESLint across the frontend |
| `frontend/` | `npm run preview` | Preview the production build locally |

---

## Security Notes
- Never commit `backend/.env` or real API keys/secrets. A root `.gitignore` is included to keep environment files and `node_modules` out of version control.
- Before deploying to production, set `secure: true` on the JWT cookie (e.g., `process.env.NODE_ENV !== "development"`) and update the CORS origin and frontend API base URL.

---

## License
ISC (per `backend/package.json`).
