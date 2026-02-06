import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI")
if not MONGODB_URI:
    raise ValueError("MONGODB_URI is not set in .env")

client = AsyncIOMotorClient(MONGODB_URI)
db = client.get_default_database() 

# Collections
employee_collection = db["employees"] 
attendance_collection = db["attendances"] 
