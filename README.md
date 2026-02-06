# HRMS Lite

## Prerequisites
-   **Node.js** (for Frontend)
-   **Python 3.x** (for Backend)
-   **MongoDB Atlas** (for Database)

## How to Run

### 1. Backend (FastAPI)
navigate to the `server` directory and run:

```sh
cd server
py main.py
# OR
uvicorn main:app --reload --port 5000
```
Server runs at: `http://localhost:5000`

### 2. Frontend (React)
Navigate to the `client` directory and run:

```sh
cd client
npm run dev
```
App runs at: `http://localhost:5173`
