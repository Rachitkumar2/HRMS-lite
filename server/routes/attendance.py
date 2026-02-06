from fastapi import APIRouter, HTTPException, status
from typing import List, Optional
from models import AttendanceModel, CreateAttendanceModel
from database import attendance_collection, employee_collection
from bson import ObjectId
from datetime import datetime, time

router = APIRouter()

@router.get("/{employee_id}", response_model=List[AttendanceModel])
async def get_attendance(employee_id: str, month: Optional[int] = None, year: Optional[int] = None):
    
    if not ObjectId.is_valid(employee_id):
          raise HTTPException(status_code=400, detail="Invalid Employee ID")

    query = {"employeeId": ObjectId(employee_id)}

    if month and year:
       
        try:
            start_date = datetime(year, month, 1)
            
            if month == 12:
                end_date = datetime(year + 1, 1, 1)
            else:
                end_date = datetime(year, month + 1, 1)
                
            query["date"] = {"$gte": start_date, "$lt": end_date}
        except ValueError:
             raise HTTPException(status_code=400, detail="Invalid date filter parameters")

    attendances = await attendance_collection.find(query).sort("date", -1).to_list(length=None)
    return attendances

@router.post("/", response_model=AttendanceModel, status_code=status.HTTP_201_CREATED)
async def mark_attendance(attendance: CreateAttendanceModel):
    
    if not ObjectId.is_valid(attendance.employeeId):
         raise HTTPException(status_code=404, detail="Employee not found")
         
    employee = await employee_collection.find_one({"_id": ObjectId(attendance.employeeId)})
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    record_date = attendance.date
    start_of_day = datetime.combine(record_date.date(), time.min)
    end_of_day = datetime.combine(record_date.date(), time.max)
    
    existing = await attendance_collection.find_one({
        "employeeId": ObjectId(attendance.employeeId),
        "date": {"$gte": start_of_day, "$lte": end_of_day}
    })

    if existing:
        
        await attendance_collection.update_one(
            {"_id": existing["_id"]},
            {"$set": {"status": attendance.status, "updatedAt": datetime.now()}}
        )
        updated_record = await attendance_collection.find_one({"_id": existing["_id"]})
        return updated_record

    
    new_attendance = attendance.model_dump()
    new_attendance["employeeId"] = ObjectId(attendance.employeeId) # Store as ObjectId
    new_attendance["createdAt"] = datetime.now()
    new_attendance["updatedAt"] = datetime.now()
    
    result = await attendance_collection.insert_one(new_attendance)
    created_record = await attendance_collection.find_one({"_id": result.inserted_id})
    return created_record
