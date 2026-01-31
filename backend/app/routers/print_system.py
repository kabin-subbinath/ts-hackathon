from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime, timedelta

router = APIRouter(
    prefix="/print",
    tags=["print"],
)

# --- Mock Data ---
PRINTERS = [
    {"id": 1, "name": "Library Main Printer", "status": "Online", "queue_length": 2},
    {"id": 2, "name": "Block A Lab Printer", "status": "Online", "queue_length": 0},
    {"id": 3, "name": "Admin Block Copier", "status": "Busy", "queue_length": 15},
    {"id": 4, "name": "Hostel Ground Floor", "status": "Offline", "queue_length": 0},
]

BOOKINGS = []

class PrintBookingRequest(BaseModel):
    student_id: str
    file_name: str
    pages: int
    preferred_time: str # "Now" or HH:MM format

class PrintBookingResponse(BaseModel):
    booking_id: int
    printer_name: str
    estimated_wait_time: str
    slot_time: str
    message: str

class PrinterStatus(BaseModel):
    id: int
    name: str
    status: str
    queue_length: int
    predicted_wait_time: str # AI prediction

# --- Logic ---

def predict_wait_time(queue_length: int) -> str:
    # Simple AI/Heuristic: 30 seconds per page, avg 5 pages per job
    avg_job_time_mins = 2.5
    wait_mins = queue_length * avg_job_time_mins
    if wait_mins == 0:
        return "No wait"
    return f"{int(wait_mins)} mins"

@router.get("/status", response_model=List[PrinterStatus])
async def get_printer_status():
    status_list = []
    for p in PRINTERS:
        status_list.append(PrinterStatus(
            id=p["id"],
            name=p["name"],
            status=p["status"],
            queue_length=p["queue_length"],
            predicted_wait_time=predict_wait_time(p["queue_length"])
        ))
    return status_list

@router.post("/book", response_model=PrintBookingResponse)
async def book_print_slot(booking: PrintBookingRequest):
    # AI Logic: Find best printer (Online and lowest queue)
    available_printers = [p for p in PRINTERS if p["status"] == "Online"]
    if not available_printers:
        raise HTTPException(status_code=503, detail="No printers available")
    
    # Sort by queue length
    best_printer = sorted(available_printers, key=lambda x: x["queue_length"])[0]
    
    # Simulate adding to queue
    booking_id = len(BOOKINGS) + 1001
    
    # Calculate slot time
    if booking.preferred_time == "Now":
        wait_minutes = best_printer["queue_length"] * 2.5
        slot_time = (datetime.now() + timedelta(minutes=wait_minutes)).strftime("%H:%M")
    else:
        slot_time = booking.preferred_time

    # Update mock state (reset on restart)
    best_printer["queue_length"] += 1
    
    response = PrintBookingResponse(
        booking_id=booking_id,
        printer_name=best_printer["name"],
        estimated_wait_time=predict_wait_time(best_printer["queue_length"] - 1), # Wait time before this job
        slot_time=slot_time,
        message="Booking confirmed! Please arrive 5 mins early."
    )
    BOOKINGS.append(response)
    return response
