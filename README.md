# Campus Facility Complaint Management System

A web application where students submit complaints about campus facilities, and complaints can be searched, filtered, updated and deleted. Built for the Full Stack Development MT2 practical examination.

**Stack:** React (Vite), Node.js, Express, MongoDB Atlas, Mongoose

**Student Name:** Aayush Sharma  
**Roll Number:** 2500320100021

## Links

| | Link |
| --- | --- |
| Live app (frontend) | https://fsd3-mt2-frontend-4725.onrender.com |
| Live API (backend) | https://fsd3-mt2-backend-4725.onrender.com |
| All complaints (API) | https://fsd3-mt2-backend-4725.onrender.com/api/complaints |
| Dashboard statistics (API) | https://fsd3-mt2-backend-4725.onrender.com/api/dashboard |
| GitHub repository | https://github.com/aayush4725/fsd3-mt2 |

The backend runs on Render's free plan and sleeps when idle, so the first request can take 50 seconds or more.

## Features

- Dashboard with total, pending, in-progress and resolved counts
- Complaint form with validation; every new complaint starts as `Pending`
- Complaint table with roll number search and category/status filters
- Complaint details with created and updated dates
- Status updates (`Pending`, `In Progress`, `Resolved`) and delete with confirmation

## Structure

```
fsd3-mt2/
├── backend/     Express REST API (config, models, controllers, routes, middleware)
├── frontend/    React app (components, pages, services)
├── render.yaml  Optional Render Blueprint
└── README.md
```

## Run locally

Requires Node.js 22.12 or newer and a MongoDB Atlas connection string.

**Backend**, from the project root:

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Set `MONGODB_URI` in `backend/.env` before running `npm run dev`. The API runs at http://localhost:5000.

**Frontend**, in a second terminal from the project root:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173.

### Environment variables

| Service | Variable | Purpose |
| --- | --- | --- |
| Backend | `MONGODB_URI` | MongoDB Atlas connection string |
| Backend | `CLIENT_URL` | Frontend URL allowed by CORS (comma separated for several) |
| Backend | `PORT` | Local port, default `5000`. Render sets this itself |
| Frontend | `VITE_API_URL` | Backend URL, without `/api` |

Data is stored in the `complaints` collection of the `CampusComplaintDB` database. Never commit `.env` files.

## REST API

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/complaints` | Submit a complaint |
| GET | `/api/complaints` | List complaints. Optional filters: `rollNumber`, `category`, `status` |
| GET | `/api/complaints/:id` | Get one complaint |
| PUT | `/api/complaints/:id` | Update details or status |
| DELETE | `/api/complaints/:id` | Delete a complaint |
| GET | `/api/dashboard` | Get complaint counts |

Example request body for `POST /api/complaints`:

```json
{
  "studentName": "Student Name",
  "rollNumber": "ROLL123",
  "email": "student@example.com",
  "category": "Electricity",
  "location": "Block B, Room 204",
  "description": "The ceiling fan is not working."
}
```

Status codes: `200` success, `201` created, `400` invalid input or ID, `404` not found, `500` server error, `503` database unavailable.

## Deploy on Render

In MongoDB Atlas, open **Network Access** and allow Render to connect. On Render's free plan this usually means allowing `0.0.0.0/0`, so use a strong database password.

1. **Backend:** New > Web Service, and select this repository.
   - Root Directory: `backend`
   - Build Command: `npm ci`
   - Start Command: `npm start`
   - Environment: `MONGODB_URI`
2. **Frontend:** New > Static Site, and select this repository.
   - Root Directory: `frontend`
   - Build Command: `npm ci && npm run build`
   - Publish Directory: `dist`
   - Environment: `VITE_API_URL` = the backend URL from step 1
3. **CORS:** on the backend, set `CLIENT_URL` to the frontend URL from step 2 and redeploy.

`VITE_API_URL` is built into the frontend, so redeploy the frontend whenever it changes. Free Render services sleep when idle, so the first request can be slow.
