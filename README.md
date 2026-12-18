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

*(Add screenshots of your running application here before submitting, e.g.:)*
- `screenshots/dashboard.png` — Dashboard & Application Table
- `screenshots/edit-form.png` — Editing an Application

---

## Known Limitations

- Single-user tracker: no user login/authentication system is included.
- Requires an active internet connection and an approved IP address in MongoDB Atlas Network Access.
- Pagination is not implemented; best suited for personal student internship tracking.

---

## Code0 AI Usage Log

*(Complete these 3–5 entries in VS Code using the Code0 extension and replace the placeholders with your actual results before pushing to GitHub.)*

### Activity 1: Understanding Project Architecture
- **What I asked Code0**: *"[Paste your actual prompt to Code0]"*
- **Assistance provided**: *"[Summarize what Code0 explained]"*
- **Independently verified**: *"[What you checked in the files/terminal yourself]"*
- **Final outcome**: *"[How it helped you understand or structure the project]"*

### Activity 2: Backend API Review (`applicationController.js`)
- **What I asked Code0**: *"[Paste your actual prompt to Code0]"*
- **Assistance provided**: *"[Summarize what Code0 suggested]"*
- **Independently verified**: *"[What you tested via terminal/browser]"*
- **Final outcome**: *"[Final result]"*

### Activity 3: Frontend Component Review (`ApplicationForm.jsx` / `Dashboard.jsx`)
- **What I asked Code0**: *"[Paste your actual prompt to Code0]"*
- **Assistance provided**: *"[Summarize what Code0 suggested]"*
- **Independently verified**: *"[What you checked with `npm run lint` and in the browser]"*
- **Final outcome**: *"[Final result]"*
