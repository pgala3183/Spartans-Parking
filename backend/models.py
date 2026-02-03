from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

class Garage(BaseModel):
    id: str
    name: str
    capacity: int
    occupied: int
    status: str  # "OPEN", "FULL", "CLOSED"
    updated_at: datetime

class ParkingSlot(BaseModel):
    id: str
    garage_id: str
    section: str
    row: str
    column: int
    hourly_rate: float
    is_booked: bool
    booking_id: Optional[str] = None
    booking_end_time: Optional[datetime] = None

class Booking(BaseModel):
    id: str
    user_id: str
    garage_id: str
    slot_id: str
    duration_hours: int
    start_time: datetime
    end_time: datetime
    total_price: float
    status: str  # "ACTIVE", "EXPIRED", "CANCELLED"
    created_at: datetime
    slot_section: Optional[str] = None
    slot_row: Optional[str] = None
    slot_column: Optional[int] = None

class GarageUpdate(BaseModel):
    occupied: Optional[int] = None
    status: Optional[str] = None

class BookingCreate(BaseModel):
    garage_id: str
    slot_id: str
    duration_hours: int
    user_id: str

class BookingCancel(BaseModel):
    user_id: str
