from fastapi import APIRouter, HTTPException, status
from typing import List
from models import EmployeeModel, CreateEmployeeModel
from database import employee_collection, attendance_collection
from bson import ObjectId
from pymongo import DESCENDING

router = APIRouter()

@router.get("/", response_model=List[EmployeeModel])
async def get_employees():
    pipeline = [
        {
            "$lookup": {
                "from": "attendances", 
                "localField": "_id",
                "foreignField": "employeeId",
                "as": "attendanceRecords"
            }
        },
        {
            "$addFields": {
                "totalPresent": {
                    "$size": {
                        "$filter": {
                            "input": "$attendanceRecords",
                            "as": "att",
                            "cond": { "$eq": ["$$att.status", "Present"] }
                        }
                    }
                }
            }
        },
        {
            "$project": {
                "attendanceRecords": 0
            }
        },
        { "$sort": { "createdAt": -1 } }
    ]
    
    employees = await employee_collection.aggregate(pipeline).to_list(length=None)
    return employees

@router.post("/", response_model=EmployeeModel, status_code=status.HTTP_201_CREATED)
async def create_employee(employee: CreateEmployeeModel):
    existing_id = await employee_collection.find_one({"employeeId": employee.employeeId})
    if existing_id:
        raise HTTPException(status_code=400, detail="Employee ID already exists")
        
    existing_email = await employee_collection.find_one({"email": employee.email})
    if existing_email:
        raise HTTPException(status_code=400, detail="Email already exists")

    new_employee = employee.model_dump()
    new_employee["createdAt"] = datetime.now()
    new_employee["updatedAt"] = datetime.now()
    
    result = await employee_collection.insert_one(new_employee)
    created_employee = await employee_collection.find_one({"_id": result.inserted_id})
    return created_employee

from datetime import datetime

@router.delete("/{id}")
async def delete_employee(id: str):
    if not ObjectId.is_valid(id):
        raise HTTPException(status_code=404, detail="Invalid ID format")
        
    result = await employee_collection.delete_one({"_id": ObjectId(id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Employee not found")
        
    return {"message": "Employee deleted"}
