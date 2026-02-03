from fastapi import APIRouter, HTTPException
from models import Garage, GarageUpdate
from storage import store

router = APIRouter(prefix="/api/garages", tags=["garages"])

@router.get("", response_model=list[Garage])
async def get_all_garages():
    """Get all garages"""
    store.check_expired_bookings()
    return store.get_all_garages()

@router.get("/{garage_id}", response_model=Garage)
async def get_garage(garage_id: str):
    """Get a specific garage by ID"""
    store.check_expired_bookings()
    garage = store.get_garage(garage_id)
    if not garage:
        raise HTTPException(status_code=404, detail="Garage not found")
    return garage

@router.patch("/{garage_id}", response_model=Garage)
async def update_garage(garage_id: str, update: GarageUpdate):
    """Update garage (admin only)"""
    store.check_expired_bookings()
    try:
        garage = store.update_garage(
            garage_id,
            occupied=update.occupied,
            status=update.status
        )
        if not garage:
            raise HTTPException(status_code=404, detail="Garage not found")
        return garage
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/{garage_id}/slots")
async def get_garage_slots(garage_id: str, section: str = None):
    """Get all slots for a garage, optionally filtered by section"""
    store.check_expired_bookings()
    garage = store.get_garage(garage_id)
    if not garage:
        raise HTTPException(status_code=404, detail="Garage not found")
    
    slots = store.get_garage_slots(garage_id, section)
    return slots
