from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import employees, attendance, dashboard
import uvicorn
import os

app = FastAPI(title="HRMS Lite API")


origins = [
    "http://localhost:5173", 
    "http://127.0.0.1:5173",
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(employees.router, prefix="/api/employees", tags=["Employees"])
app.include_router(attendance.router, prefix="/api/attendance", tags=["Attendance"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])

@app.get("/")
async def root():
    return {"message": "HRMS Lite API (FastAPI) is running"}

if __name__ == "__main__":
    
    uvicorn.run("main:app", host="127.0.0.1", port=5000, reload=True)
