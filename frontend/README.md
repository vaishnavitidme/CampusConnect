# CampusConnect frontend

React and Vite frontend for the CampusConnect event platform.

## Run locally

1. Node.js 24.23.0 and npm are included in `.tools/nodejs` for this workspace.
2. From this folder, run `.\.tools\nodejs\npm.cmd install` and then `.\.tools\nodejs\npm.cmd run dev` in PowerShell.
3. Start the FastAPI backend from `..\backend\backend` with `uvicorn app.main:app --reload`.
4. Open the local URL printed by Vite (usually `http://localhost:5173`).

The frontend expects the API at `http://localhost:8000`. Copy `.env.example` to `.env` to set `VITE_API_URL` to another backend URL. It uses the seeded student ID from `..\database\schema.sql` for the workshop registration flow. When the API is unavailable, the app shows sample events so the interface can still be explored.
