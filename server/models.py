from pydantic import BaseModel, EmailStr, Field, BeforeValidator
from typing import Optional, List
from datetime import datetime
from typing_extensions import Annotated


PyObjectId = Annotated[str, BeforeValidator(str)]

class EmployeeModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    employeeId: str
    name: str
    email: EmailStr
    department: str
    totalPresent: Optional[int] = 0

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True

class CreateEmployeeModel(BaseModel):
    employeeId: str
    name: str
    email: EmailStr
    department: str

class AttendanceModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    employeeId: PyObjectId = Field(...) 
    date: datetime
    status: str 

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True

class CreateAttendanceModel(BaseModel):
    employeeId: str 
    date: datetime
    status: str
