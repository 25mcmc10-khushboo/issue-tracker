# Issue Tracker

A full-stack web application for creating, managing, and resolving project issues. Built with the MERN stack (MongoDB, Express.js, React.js, Node.js) as a practical assessment project for the Software Developer Intern role at Frigga Cloud Labs.

---

## Table of Contents

1. [Problem Statement](#problem-statement)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Project Architecture](#project-architecture)
5. [Folder Structure](#folder-structure)
6. [MongoDB Data Model](#mongodb-data-model)
7. [Backend API Documentation](#backend-api-documentation)
8. [Environment Variable Configuration](#environment-variable-configuration)
9. [Prerequisites](#prerequisites)
10. [Local Setup Instructions](#local-setup-instructions)
11. [Running the Application](#running-the-application)
12. [Building for Production](#building-for-production)
13. [Verification Checklist](#verification-checklist)
14. [Error Handling and Validation](#error-handling-and-validation)
15. [Screenshots](#screenshots)
16. [AI-Assisted Development Log](#ai-assisted-development-log)

---

## Problem Statement

Development teams often struggle to track bugs, feature requests, and tasks without a centralised system. This application provides a simple, purpose-built issue tracker that allows users to log issues, assign priorities, update statuses as work progresses, and filter or search across all recorded issues — without requiring a user account or complex setup.

---

## Features

The following features are implemented and functional:

- **Create issues** — submit a title (required), an optional description, and a priority level (Low / Medium / High)
- **View all issues** — issues are displayed newest-first in a card-based list
- **Update issue status** — change the status of any issue inline between Open, In Progress, and Resolved using a dropdown
- **Delete issues** — remove an issue permanently with a single button click
- **Filter by status** — narrow the list to Open, In Progress, or Resolved issues
- **Filter by priority** — narrow the list to Low, Medium, or High priority issues
- **Search** — filter issues in real time by matching text against both the title and description fields
- **Priority badges** — colour-coded badges (blue / amber / red) identify priority at a glance
- **Loading and error states** — the UI shows a loading indicator while fetching, an error message with a Retry button on failure, and an empty-state message when no issues match
- **Input validation** — both the frontend form and the backend API enforce that the title field is not empty; the backend also validates status and priority against their allowed values
- **Responsive layout** — the filter bar collapses to a single-column layout on screens narrower than 640 px
- **Health check endpoint** — `GET /api/health` confirms the server is running

---

## Technology Stack

| Layer | Technology | Installed version |
|-------|-----------|------------------|
| Frontend framework | React | 19.3.1 |
| Frontend build tool | Vite | 8.4.4 |
| Frontend language | JavaScript (JSX) | ES2020+ |
| HTTP client | Native `fetch` API | — |
| Backend runtime | Node.js | 20.19.0 or later required |
| Backend framework | Express | 4.22.3 |
| Database | MongoDB (server) | 6+ recommended |
| ODM | Mongoose | 9.13.6 |
| MongoDB Node.js driver | mongodb | 7.9.1 (installed by Mongoose) |
| Environment variables | dotenv | 16.6.1 |
| Cross-origin requests | cors | 2.8.6 |
| Development server | nodemon | 3.1.11 |

No external UI component library, no authentication library, and no state management library (Redux, Zustand, etc.) are used. All state is managed with React's built-in `useState` and `useEffect` hooks.

---

## Project Architecture

```
Browser (React SPA)
      │
      │  HTTP (fetch API, JSON)
      ▼
Express REST API  ──► Mongoose ODM  ──► MongoDB
(Node.js, port 5000)
```

The frontend is a **single-page application** served by Vite's dev server (port 5173 by default) during development. It communicates with the backend exclusively through JSON REST API calls to `http://localhost:5000/api/issues`.

The backend follows the **MVC pattern**:
- **Model** (`models/issue.js`) — Mongoose schema and model
- **Controller** (`controllers/issueController.js`) — business logic and request/response handling
- **Routes** (`routes/issueRoutes.js`) — URL-to-controller mapping

---

## Folder Structure

```
issue-tracker/
├── .gitignore                      # Ignores node_modules, .env, dist
├── README.md                       # This file
├── docs/
│   └── screenshots/                # Application screenshots
│       ├── dashboard.png
│       ├── create-issue.png
│       ├── search-filter.png
│       ├── search-filter-status.png
│       ├── issue-management.png
│       └── validation-error.png
│
├── backend/
│   ├── .env                        # Local secrets — NOT committed
│   ├── .env.example                # Safe template — committed
│   ├── package.json
│   ├── server.js                   # Express app entry point
│   ├── config/
│   │   └── db.js                   # MongoDB connection logic
│   ├── models/
│   │   └── issue.js                # Mongoose schema and model
│   ├── controllers/
│   │   └── issueController.js      # Route handler functions
│   └── routes/
│       └── issueRoutes.js          # Express router
│
└── frontend/
    ├── index.html                  # Vite HTML entry point
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx                # React root render
        ├── App.jsx                 # Root component and global state
        ├── App.css                 # Component styles
        ├── index.css               # Global/body styles
        ├── components/
        │   ├── IssueForm.jsx       # Create-issue form
        │   ├── FilterBar.jsx       # Search, status, and priority filters
        │   ├── IssueList.jsx       # List container with loading/error states
        │   └── IssueItem.jsx       # Single issue card
        └── services/
            └── issueApi.js         # fetch wrapper functions for the API
```

---

## MongoDB Data Model

**Collection name:** `issues` (automatically pluralised by Mongoose from the model name `Issue`)

| Field | Type | Required | Default | Allowed values |
|-------|------|----------|---------|---------------|
| `_id` | ObjectId | auto | — | auto-generated by MongoDB |
| `title` | String | Yes | — | Any non-empty string (trimmed) |
| `description` | String | No | `""` | Any string (trimmed) |
| `status` | String | No | `"Open"` | `"Open"`, `"In Progress"`, `"Resolved"` |
| `priority` | String | No | `"Medium"` | `"Low"`, `"Medium"`, `"High"` |
| `createdAt` | Date | No | `Date.now` | Set at creation; not updated |
| `__v` | Number | auto | — | Mongoose version key |

**Example document stored in MongoDB:**

```json
{
  "_id": "6679c1f2a3b4e5d6f7890123",
  "title": "Login button unresponsive on mobile",
  "description": "Reproduced on iPhone 14 / Safari 17. Tap target appears correct but no event fires.",
  "status": "In Progress",
  "priority": "High",
  "createdAt": "2026-12-17T10:30:00.000Z",
  "__v": 0
}
```

---

## Backend API Documentation

**Base URL (local):** `http://localhost:5000/api`

All request and response bodies use `Content-Type: application/json`.

---

### GET `/api/health`

Confirms the server is running. No request body required.

**Response — 200 OK**

```json
{
  "status": "ok",
  "message": "Issue Tracker API is running"
}
```

---

### GET `/api/issues`

Returns all issues, newest first. All query parameters are optional.

| Query parameter | Type | Description |
|----------------|------|-------------|
| `status` | string | Filter by status. Must be `Open`, `In Progress`, or `Resolved`. Omit (or send `All`) to return all statuses. |
| `priority` | string | Filter by priority. Must be `Low`, `Medium`, or `High`. Omit (or send `All`) to return all priorities. |
| `search` | string | Case-insensitive substring search across the `title` and `description` fields. |

**Example request — all issues**

```
GET http://localhost:5000/api/issues
```

**Example request — filtered**

```
GET http://localhost:5000/api/issues?status=Open&priority=High&search=login
```

**Response — 200 OK**

```json
[
  {
    "_id": "6679c1f2a3b4e5d6f7890123",
    "title": "Login button unresponsive on mobile",
    "description": "Reproduced on iPhone 14 / Safari 17.",
    "status": "Open",
    "priority": "High",
    "createdAt": "2026-12-17T10:30:00.000Z",
    "__v": 0
  }
]
```

**Error responses**

| Status | Condition |
|--------|-----------|
| 400 | `status` or `priority` query value is not in the allowed list |
| 500 | Unexpected server or database error |

---

### POST `/api/issues`

Creates a new issue.

**Request body**

```json
{
  "title": "Login button unresponsive on mobile",
  "description": "Reproduced on iPhone 14 / Safari 17.",
  "priority": "High"
}
```

| Field | Required | Notes |
|-------|----------|-------|
| `title` | Yes | Non-empty string; leading/trailing whitespace is stripped |
| `description` | No | Defaults to `""` |
| `status` | No | Defaults to `"Open"`; must be a valid value if provided |
| `priority` | No | Defaults to `"Medium"`; must be a valid value if provided |

**Response — 201 Created**

```json
{
  "_id": "6679c1f2a3b4e5d6f7890123",
  "title": "Login button unresponsive on mobile",
  "description": "Reproduced on iPhone 14 / Safari 17.",
  "status": "Open",
  "priority": "High",
  "createdAt": "2026-12-17T10:30:00.000Z",
  "__v": 0
}
```

**Error responses**

| Status | Condition |
|--------|-----------|
| 400 | `title` is missing, empty, or whitespace-only; `status` or `priority` value is invalid |
| 500 | Unexpected server or database error |

---

### PATCH `/api/issues/:id`

Partially updates an existing issue. Send only the fields you want to change.

**URL parameter:** `:id` — the MongoDB `_id` of the issue (24-character hex string)

**Request body (example — status update)**

```json
{
  "status": "In Progress"
}
```

**Request body (example — full update)**

```json
{
  "title": "Updated title",
  "description": "Updated description",
  "status": "Resolved",
  "priority": "Low"
}
```

Only the fields `title`, `description`, `status`, and `priority` are accepted. Any other fields in the body are ignored.

**Response — 200 OK**

Returns the complete updated issue document (same shape as POST response).

**Error responses**

| Status | Condition |
|--------|-----------|
| 400 | `:id` is not a valid 24-character MongoDB ObjectId; `title` is set to empty string; `status` or `priority` value is invalid |
| 404 | No issue found with the given `:id` |
| 500 | Unexpected server or database error |

---

### DELETE `/api/issues/:id`

Permanently deletes an issue.

**URL parameter:** `:id` — the MongoDB `_id` of the issue

**Example request**

```
DELETE http://localhost:5000/api/issues/6679c1f2a3b4e5d6f7890123
```

**Response — 200 OK**

```json
{
  "message": "Issue deleted successfully",
  "id": "6679c1f2a3b4e5d6f7890123"
}
```

**Error responses**

| Status | Condition |
|--------|-----------|
| 400 | `:id` is not a valid 24-character MongoDB ObjectId |
| 404 | No issue found with the given `:id` |
| 500 | Unexpected server or database error |

---

## Environment Variable Configuration

The backend reads two environment variables from `backend/.env`.  
**This file is never committed.** Use `backend/.env.example` as a template.

**Step 1 — Copy the template**

```powershell
Copy-Item backend\.env.example backend\.env
```

**Step 2 — Edit `backend/.env` and fill in your values**

```env
# Port the Express server listens on
PORT=5000

# MongoDB connection string
# Local MongoDB:
MONGO_URI=mongodb://127.0.0.1:27017/issue_tracker

# MongoDB Atlas (cloud):
# MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/issue_tracker
```

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Port for the Express server. Defaults to `5000` if not set. |
| `MONGO_URI` | Yes | Full MongoDB connection string including database name. |

> ⚠️ **Never commit `backend/.env` to version control.** The `.gitignore` at the project root already excludes it.

---

## Prerequisites

Install the following tools before setting up the project:

| Tool | Minimum version | Download |
|------|----------------|----------|
| Node.js (includes npm) | 20.19.0 or later | https://nodejs.org |
| MongoDB Community Edition | 6.x | https://www.mongodb.com/try/download/community |
| Git | Any recent version | https://git-scm.com |

Verify your installations by opening PowerShell and running:

```powershell
node --version    # e.g. v20.19.0
npm --version     # e.g. 10.2.4
mongod --version  # e.g. db version v7.0.5
git --version     # e.g. git version 2.44.0
```

---

## Local Setup Instructions

Follow these steps in order. All commands are written for Windows PowerShell.

### 1. Clone the repository

```powershell
git clone https://github.com/<your-username>/issue-tracker.git
cd issue-tracker
```

### 2. Configure the backend environment

```powershell
Copy-Item backend\.env.example backend\.env
```

Open `backend\.env` in any text editor and set `MONGO_URI` to your local or cloud MongoDB connection string.

### 3. Install backend dependencies

```powershell
cd backend
npm install
cd ..
```

### 4. Install frontend dependencies

```powershell
cd frontend
npm install
cd ..
```

### 5. Start MongoDB (local installation only)

If you are using a local MongoDB installation, start the database service before starting the backend:

```powershell
# Option A — if mongod is on your PATH
mongod

# Option B — start the Windows service (if installed as a service)
Start-Service -Name MongoDB
```

If you are using MongoDB Atlas, the database is already running in the cloud; skip this step.

---

## Running the Application

You need **two terminal windows** running at the same time — one for the backend and one for the frontend.

### Terminal 1 — Start the backend

```powershell
cd backend
npm run dev
```

Expected output:

```
[nodemon] starting `node server.js`
MongoDB Connected: 127.0.0.1
Server running on http://localhost:5000
```

Verify the backend is running by opening this URL in your browser:

```
http://localhost:5000/api/health
```

You should see: `{"status":"ok","message":"Issue Tracker API is running"}`

### Terminal 2 — Start the frontend

```powershell
cd frontend
npm run dev
```

Expected output:

```
  VITE  ready in ... ms

  ➜  Local:   http://localhost:5173/
```

Open `http://localhost:5173` in your browser to use the application.

---

## Building for Production

To create an optimised static build of the frontend:

```powershell
cd frontend
npm run build
```

Vite compiles and minifies the output into `frontend/dist/`. This folder can be served by any static file host (Netlify, Vercel, AWS S3, Nginx, etc.).

> The `frontend/dist/` directory is excluded by `.gitignore` and should not be committed.

---

## Verification Checklist

This checklist distinguishes between tests that have been **completed and confirmed** and tests that are **suggested but not yet run**.  
No automated test suite exists; all verification is manual.

---

### ✅ Completed manual tests

These tests were run against the live application and passed.

| Test | Command / action | Result |
|------|-----------------|--------|
| Backend health check | `GET http://localhost:5000/api/health` | Returned `200 OK` with `{"status":"ok","message":"Issue Tracker API is running"}` |
| Fetch all issues | `GET http://localhost:5000/api/issues` | Returned 4 existing records in JSON array, newest first |
| Dependency security audit | `npm audit` run inside `backend/` | Returned 0 vulnerabilities |

---

### 🔲 Suggested manual tests (not yet run)

Run these after setup to verify all application workflows.

#### Backend health

- [ ] The backend terminal shows `MongoDB Connected: ...` with no errors on startup

#### Create an issue

- [ ] Fill in a title and click **Add Issue** — a new card appears at the top of the list
- [ ] Submit the form with an empty title — the form shows `Title is required.` and does NOT call the API
- [ ] Send `POST /api/issues` with no title — the API returns `400` with a descriptive message

#### Read and filter issues

- [ ] All issues are listed on page load, newest first
- [ ] Changing the **Status** dropdown filters the list immediately
- [ ] Changing the **Priority** dropdown filters the list immediately
- [ ] Typing in the **Search** box filters by title and description (case-insensitive)
- [ ] Combining status, priority, and search together narrows the list correctly

#### Update an issue status

- [ ] Change the status dropdown on any issue card — the card updates without a page reload
- [ ] Send `PATCH /api/issues/<id>` with an invalid status value — the API returns `400`
- [ ] Send `PATCH /api/issues/000000000000000000000000` — the API returns `404`

#### Delete an issue

- [ ] Click **Delete** on any issue card — the card is removed from the list immediately
- [ ] Send `DELETE /api/issues/bad-id` — the API returns `400 Invalid issue ID format`

#### Error states

- [ ] Stop the backend while the frontend is open — an error message appears with a Retry button
- [ ] Restart the backend and click **Retry** — the issue list reloads successfully

---

## Error Handling and Validation

### Backend validation

| Layer | Rule | HTTP response |
|-------|------|--------------|
| Controller | `title` missing or whitespace-only | `400 Bad Request` |
| Controller | `status` query or body value not in allowed list | `400 Bad Request` |
| Controller | `priority` query or body value not in allowed list | `400 Bad Request` |
| Controller | `:id` not a valid 24-hex ObjectId | `400 Bad Request` |
| Mongoose | Schema `enum` violation (status or priority) | `400 Bad Request` |
| Mongoose | Required field missing | `400 Bad Request` |
| Controller | Issue not found by `_id` | `404 Not Found` |
| Controller | Any unexpected error | `500 Internal Server Error` |

The search query input is regex-escaped before being passed to MongoDB to prevent regex-injection attacks.

### Frontend validation

| Rule | Behaviour |
|------|-----------|
| Empty title on submit | Form displays an inline error; API is never called |
| API error on create | Error message shown below the form heading |
| API error on status change or delete | Error banner shown above the issue list |
| Loading state | "Loading issues..." placeholder shown while the first fetch is in progress |
| Empty result set | "No issues found. Create one above or adjust your filters." message shown |

---

## Screenshots

All screenshots are captured from the live running application.

---

### 1. Dashboard

The complete Issue Tracker interface — header, Create Issue form, filter bar, and the issue list with colour-coded priority badges and inline status dropdowns.

![Dashboard](docs/screenshots/dashboard.png)

---

### 2. Create New Issue

The issue creation form with the Title field, Description textarea, and Priority dropdown.

![Create New Issue](docs/screenshots/create-issue.png)

---

### 3. Search and Filter

**Text search** — the search box narrows the issue list in real time by matching against both the title and description fields.

![Search and Filter](docs/screenshots/search-filter.png)

**Status filter** — the Status dropdown further narrows the list to issues matching a selected status.

![Search and Filter — Status](docs/screenshots/search-filter-status.png)

---

### 4. Issue Management

Issue cards with their colour-coded priority badges and inline status dropdowns. Each card's status can be updated directly from the list.

![Issue Management](docs/screenshots/issue-management.png)

---

### 5. Validation Error

The inline validation error displayed when the Title field is left empty and the form is submitted. The API is never called in this case — the check runs entirely in the browser.

![Validation Error](docs/screenshots/validation-error.png)

---

## AI-Assisted Development Log

## Known Limitations

- No user authentication or role-based access control.
- No automated unit or integration test suite; verification is manual.
- No UI form yet for editing an issue's title or description (only status can be updated inline via the dropdown, although `PATCH /api/issues/:id` supports updating all fields).
- Search fires on every keystroke without debouncing, and there is no pagination or delete-confirmation dialog.
- API base URL is hardcoded to `http://localhost:5000` in `frontend/src/services/issueApi.js`, and CORS is open to all origins for local development.
- `npm run build` could not complete in the local environment because the `C:` drive temp directory was nearly full (all 22 Vite modules transformed before the bundler ran out of disk/memory space).

---

## AI-Assisted Development Log

This project was developed and audited with assistance from **Code0 (Code-Zero)**, the AI coding agent inside the VS Code extension [CodeZero by Frigga](https://marketplace.visualstudio.com/items?itemName=frigga.code0).

The table below documents five specific activities where Code0 assisted during the project:

| # | Development Activity | How Code0 Assisted | What I Independently Reviewed or Tested | Outcome |
|---|---------------------|-------------------|----------------------------------------|---------|
| 1 | Codebase analysis & issue discovery | Inspected the backend and frontend without modifying files; mapped MVC architecture and REST routes; flagged 6 issues including missing `.gitignore`, case-sensitive model import, un-debounced search, and missing documentation | Reviewed the findings list and prioritized security and cross-platform fixes before committing code | Clear, prioritized fix plan covering secrets, Linux/macOS compatibility, and cleanup |
| 2 | Environment & security hardening | Verified `PORT` usage in `server.js`, created root `.gitignore` (`node_modules/`, `.env`, `dist/`, `frontend/dist/`), and created `backend/.env.example` with placeholder values only | Checked `.gitignore` rules and confirmed `backend/.env` and `node_modules/` are excluded and `.env.example` contains no real credentials | Real credentials are protected from accidental Git commits |
| 3 | Cross-platform require path fix | Found `issueController.js` line 2 used `require('../models/Issue')` while the file on disk is `models/issue.js`, and updated the import path to lowercase | Reviewed the one-line diff and confirmed Windows is case-insensitive while Linux/macOS require exact filename casing | Controller import now works on case-sensitive file systems |
| 4 | GitHub submission readiness review & cleanup | Audited all untracked files; flagged hidden `.dist/` folder, default Vite title, boilerplate `frontend/README.md`, and unused SVGs. Added `.dist/` to `.gitignore`, changed `<title>` in `frontend/index.html` to `Issue Tracker`, deleted `frontend/README.md`, `react.svg`, and `vite.svg`, and confirmed `hero.png` had zero references without deleting it | Reviewed the proposed file list and approved only safe cleanup changes; ran the app locally to capture real screenshots | Cleaner repository without Vite scaffold noise or unguarded `.dist/` folder |
| 5 | Documentation & screenshot integration | Created and revised the root `README.md` using exact lockfile versions (Mongoose `9.13.6`, `mongodb` `7.9.1`, Express `4.22.3`, React `19.3.1`, Vite `8.4.4`, Node.js `20.19.0+`), documented all API endpoints, separated completed vs. suggested manual tests, and integrated all 6 screenshots from `docs/screenshots/` | Captured all 6 screenshots from the running app, verified `GET /api/health`, confirmed `GET /api/issues` returned 4 records, checked `npm audit` returned 0 vulnerabilities, and reviewed the final README accuracy | Complete, submission-ready README with verified versions and live screenshots |

---

## Author

Name: Khushboo Kumari  
GitHub:[25mcmc10-khushboo](https://github.com/25mcmc10-khushboo)
Assessment:Software Developer Intern — Frigga Cloud Labs  
Submission date:December 18, 2026

---

*Built with the MERN stack. Assisted by Code0 (Code-Zero by Frigga).*
