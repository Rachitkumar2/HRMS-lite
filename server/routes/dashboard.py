from fastapi import APIRouter
from database import employee_collection, attendance_collection
from datetime import datetime, time

router = APIRouter()

@router.get("/summary")
async def get_dashboard_summary():
    total_employees = await employee_collection.count_documents({})
    
    today = datetime.now()
    start_of_day = datetime.combine(today.date(), time.min)
    end_of_day = datetime.combine(today.date(), time.max)
    
    present_today = await attendance_collection.count_documents({
        "date": {"$gte": start_of_day, "$lte": end_of_day},
        "status": "Present"
    })
    
    absent_today = await attendance_collection.count_documents({
        "date": {"$gte": start_of_day, "$lte": end_of_day},
        "status": "Absent"
    })
    
    return {
        "totalEmployees": total_employees,
        "presentToday": present_today,
        "absentToday": absent_today
    }
