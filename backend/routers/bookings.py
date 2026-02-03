from fastapi import APIRouter, HTTPException
from models import Booking, BookingCreate, BookingCancel
from storage import store

router = APIRouter(prefix="/api/bookings", tags=["bookings"])

@router.post("", response_model=Booking, status_code=201)
async def create_booking(booking_data: BookingCreate):
    """Create a new booking"""
    store.check_expired_bookings()
    try:
        booking = store.create_booking(
            garage_id=booking_data.garage_id,
            slot_id=booking_data.slot_id,
            duration_hours=booking_data.duration_hours,
            user_id=booking_data.user_id
        )
        return booking
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("")
async def get_user_bookings(user_id: str):
    """Get all bookings for a user"""
    store.check_expired_bookings()
    bookings = store.get_user_bookings(user_id)
    # Sort by created_at descending
    bookings.sort(key=lambda b: b.created_at, reverse=True)
    # Add slot information to each booking
    for booking in bookings:
        slot = store.get_slot(booking.slot_id)
        if slot:
            booking.slot_section = slot.section
            booking.slot_row = slot.row
            booking.slot_column = slot.column
    return bookings

@router.get("/{booking_id}", response_model=Booking)
async def get_booking(booking_id: str):
    """Get a specific booking by ID"""
    store.check_expired_bookings()
    booking = store.get_booking(booking_id)
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return booking

@router.delete("/{booking_id}")
async def cancel_booking(booking_id: str, user_id: str):
    """Cancel a booking"""
    store.check_expired_bookings()
    try:
        success = store.cancel_booking(booking_id, user_id)
        if not success:
            raise HTTPException(status_code=404, detail="Booking not found or already cancelled")
        return {"message": "Booking cancelled successfully"}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
