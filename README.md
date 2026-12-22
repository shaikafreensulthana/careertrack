# CareerTrack – Internship Application Tracker

A full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) web application built to help students organize and track their internship applications, company details, application dates, and selection statuses in one place.

> Built as a technical assessment project for a **Software Developer Internship at Frigga Cloud Labs**.

---

## Features

- **Dashboard Summary Cards**: Live counts for **Total**, **Applied**, **Interview**, **Selected**, and **Rejected** applications.
- **Add Application**: Create new internship records with company name, role, location, application date, status, and optional notes (with client-side and backend validation).
- **View All Applications**: Clean, responsive table displaying all saved applications sorted newest first.
- **Edit Application**: Pre-fill any existing record to update company details or selection status.
- **Delete Application**: Remove applications with a confirmation prompt.
- **Search & Filter**: Instantly search applications by company name and filter by status (`All`, `Applied`, `Interview`, `Selected`, `Rejected`).

---

## Tech Stack

- **Frontend**: React.js (Vite), Axios, HTML5, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas with Mongoose ODM

---

## Project Architecture

```text
CareerTrack/
├── backend/
│   ├── config/
│   │   └── db.js                      # MongoDB Atlas connection setup
│   ├── controllers/
│   │   └── applicationController.js   # CRUD business logic & validation/error handling
│   ├── models/
│   │   └── Application.js             # Mongoose schema & model
│   ├── routes/
│   │   └── applicationRoutes.js       # REST API endpoint definitions
│   ├── .env                           # Local environment variables (ignored by Git)
│   ├── package.json
│   └── server.js                      # Express app entry point
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationForm.jsx    # Add & Edit form with validation
│   │   │   ├── ApplicationList.jsx    # Search, status filter, table, actions
│   │   │   └── StatsCards.jsx         # 5-card dashboard summary
│   │   ├── pages/
│   │   │   └── Dashboard.jsx          # Main page managing state & API calls
│   │   ├── services/
│   │   │   └── applicationService.js  # Axios client for backend REST APIs
│   │   ├── App.css                    # Application styles
│   │   ├── App.jsx                    # Root component
│   │   ├── index.css                  # Global base styles
│   │   └── main.jsx                   # React DOM mount point
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

---

## REST API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/applications` | Fetch all applications (supports optional `?search=` and `?status=` query params) |
| `POST` | `/api/applications` | Create a new internship application |
| `PUT` | `/api/applications/:id` | Update an existing application by MongoDB `_id` |
| `DELETE` | `/api/applications/:id` | Delete an application by MongoDB `_id` |

---

## Installation & Setup

### Prerequisites
- Node.js (v18+ recommended) and npm
- Git
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster (make sure your IP or `0.0.0.0/0` is set to **Active** under **Security → Network Access**)

### 1. Clone the Repository
```bash
git clone <your-github-repo-url>
cd CareerTrack
```

### 2. Setup & Run Backend
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/` with:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```
Start the backend server:
```bash
npm run dev
```
Expected output:
```text
MongoDB Connected: <your-atlas-cluster-host>
Server is running on http://localhost:5000
```

### 3. Setup & Run Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Screenshots

### Dashboard Summary & Add Application Form
![CareerTrack Dashboard Summary](screenshots/dashboard-summary.png)

### Saved Applications Table
![CareerTrack Applications Table](screenshots/applications-table.png)

### MongoDB Atlas Cluster
![MongoDB Atlas Cluster0 Active](screenshots/mongodb-atlas.png)

---

## Known Limitations

- Single-user tracker: no user login/authentication system is included.
- Requires an active internet connection and an approved IP address in MongoDB Atlas Network Access.
- Pagination is not implemented; best suited for personal student internship tracking.

---

## Code0 AI Usage Log

### Activity 1: Understanding Project Architecture
- **What I asked Code0**: *"Explain the folder structure and end-to-end data flow of CareerTrack from React frontend to Express backend and MongoDB."*
- **Assistance provided**: Code0 mapped the `backend/` and `frontend/` folder structure and traced the full request/response lifecycle from `ApplicationForm.jsx` → `Dashboard.jsx` → `applicationService.js` (Axios) → `applicationRoutes.js` → `applicationController.js` → `Application.js` (Mongoose `applications` collection) → MongoDB, including env vars (`MONGO_URI`, `PORT`, `VITE_API_URL`) and error normalization.
- **Independently verified**: Checked `backend/server.js`, `backend/config/db.js`, `backend/routes/applicationRoutes.js`, `frontend/src/services/applicationService.js`, and `frontend/src/pages/Dashboard.jsx`. Confirmed one minor inaccuracy in Code0's first explanation: `Dashboard.jsx` calls `getApplications()` with no query parameters, so search/status filtering is currently done client-side (Code0 caught this in Activity 3).
- **Final outcome**: Clear understanding of the MERN architecture and how frontend state, Axios calls, Express middleware, and Mongoose validation connect.

### Activity 2: Backend API Review (`applicationController.js`)
- **What I asked Code0**: *"Review applicationController.js for error handling, input validation, regex safety in search, and partial update edge cases."*
- **Assistance provided**: Code0 verified that all handlers use `try/catch` with `handleError` (`ValidationError`/`CastError` → `400`, other errors → `500`), `escapeRegex` safely escapes regex metacharacters for search, and `updateApplication` whitelists fields and checks ObjectId validity. It also noted optional hardening items: adding `res.headersSent` guard, explicit `typeof` string checks to avoid Mongoose string coercion, confirming whether `appliedDate: null` should stay disallowed, and optimistic locking for concurrent edits.
- **Independently verified**: Ran `node --check` on all backend files and tested controller/middleware behavior (regex escaping with `C++ (India) [2026]`, invalid `appliedDate` → `400`, undefined `req.body` → `400`, invalid ObjectId → `400`, partial update preserving omitted fields, empty update → `400`, empty `appliedDate` → `400`, malformed JSON → `400`, unknown `/api` route → `404`). All checks passed.
- **Final outcome**: Confirmed `applicationController.js` safely handles search regex, validation, and partial updates; no breaking issues found, and optional improvements were documented for future iterations.

### Activity 3: Frontend Component Review (`ApplicationForm.jsx` / `Dashboard.jsx`)
- **What I asked Code0**: *"Review ApplicationForm.jsx and Dashboard.jsx for date/timezone handling, sorting consistency, duplicate submissions, and backend error feedback."*
- **Assistance provided**: Code0 confirmed local-date generation in `getTodayDate()`, consistent client/server sorting (`appliedDate` desc, `createdAt` desc), duplicate-submit protection via `isSubmitting`, and `error.response?.data?.message` error display. It suggested making edit-date parsing safer (avoiding reliance on `String(date).split('T')[0]`), adding a lock for `handleDelete` to prevent double-clicks, optionally passing search/status params to the backend API, and mapping 400 validation messages to specific form fields.
- **Independently verified**: Ran `npm run lint` (`oxlint`: 0 warnings, 0 errors) and `npm run build` (`vite build`: succeeded) in `frontend/`, and checked the reviewed lines in `ApplicationForm.jsx` and `Dashboard.jsx`.
- **Final outcome**: Confirmed lint/build cleanliness and frontend-backend sorting and error-handling alignment, with clear optional follow-up improvements identified.

### Activity 4: MongoDB Connection Debugging (`db.js` / `server.js`)
- **What I asked Code0**: *"Check why a MERN backend crashes on startup with \"Invalid scheme\" or Atlas IP whitelist errors and suggest safe error handling."*
- **Assistance provided**: Code0 explained that `"Invalid scheme"` happens when `MONGO_URI` is missing, blank, or left as the `.env.example` placeholder, whereas Atlas IP whitelist failures are infrastructure errors (timeout/access denied). It recommended validating the `mongodb://` or `mongodb+srv://` scheme before calling `mongoose.connect()`, setting `serverSelectionTimeoutMS: 10000`, adding a runtime `connection.on('error', ...)` listener, and updating `.env.example` to show a valid `mongodb+srv://` format.
- **Independently verified**: Confirmed the `Invalid scheme` root cause matched the actual backend crash, verified DNS SRV resolution and TCP port `27017` reachability to Atlas, and caught one inaccuracy in Code0's suggestion (`ipconfig` shows a private LAN IP, not the public outbound IP required by Atlas — use `https://api.ipify.org`, `curl ifconfig.me`, or Atlas's **Add Current IP Address** button). Applied the scheme check, timeout, runtime error listener, and `.env.example` update locally and tested with `node --check` and child-process checks for missing and invalid-scheme `MONGO_URI`.
- **Final outcome**: Improved startup diagnostics so missing or malformed `MONGO_URI` values fail cleanly with actionable errors, and Atlas timeouts surface in 10 seconds instead of 30 seconds.
