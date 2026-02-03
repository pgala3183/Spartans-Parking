from datetime import datetime, timedelta
from typing import Dict, List, Optional
import uuid
from models import Garage, ParkingSlot, Booking

class DataStore:
    def __init__(self):
        self.garages: Dict[str, Garage] = {}
        self.slots: Dict[str, Dict[str, List[ParkingSlot]]] = {}  # garage_id -> section -> slots[]
        self.bookings: Dict[str, Booking] = {}
        self._initialize_data()

    def _initialize_data(self):
        """Initialize default garage and slot data"""
        from datetime import datetime
        
        # Initialize garages (3 garages: North, West, South)
        garage_data = [
            {"id": "north", "name": "North Garage", "capacity": 500, "occupied": 377},
            {"id": "west", "name": "West Garage", "capacity": 450, "occupied": 320},
            {"id": "south", "name": "South Garage", "capacity": 400, "occupied": 311},
        ]
        
        for g in garage_data:
            occupied = g["occupied"]
            status = "FULL" if occupied >= g["capacity"] else "OPEN"
            self.garages[g["id"]] = Garage(
                id=g["id"],
                name=g["name"],
                capacity=g["capacity"],
                occupied=occupied,
                status=status,
                updated_at=datetime.now()
            )
            
            # Initialize slots for each garage
            self._initialize_slots_for_garage(g["id"], g["capacity"], g["occupied"])

    def _initialize_slots_for_garage(self, garage_id: str, capacity: int, occupied: int):
        """Initialize parking slots for a garage organized by sections"""
        import random
        
        sections = ["Floor 1", "Floor 2", "Floor 3"]
        slots_per_section = capacity // len(sections)
        remaining = capacity % len(sections)
        
        self.slots[garage_id] = {}
        columns_per_row = 10
        
        # Collect all slots first
        all_slots = []
        
        slot_index = 0
        for section_idx, section in enumerate(sections):
            section_slots = slots_per_section + (remaining if section_idx == 0 else 0)
            self.slots[garage_id][section] = []
            
            # Calculate how many rows we need for this section
            rows_needed = (section_slots + columns_per_row - 1) // columns_per_row  # Ceiling division
            
            for i in range(section_slots):
                row_index = i // columns_per_row
                # Generate row letter dynamically (A, B, C, ..., Z, AA, AB, etc.)
                if row_index < 26:
                    row = chr(ord('A') + row_index)
                else:
                    # For rows beyond Z, use AA, AB, etc.
                    first_letter = chr(ord('A') + (row_index // 26) - 1)
                    second_letter = chr(ord('A') + (row_index % 26))
                    row = first_letter + second_letter
                
                column = (i % columns_per_row) + 1
                slot_id = f"{garage_id}-{row}{column}"
                
                # Vary hourly rate by section (Floor 1 is more expensive)
                hourly_rate = 3.0 if section_idx == 0 else 2.5 if section_idx == 1 else 2.0
                
                slot = ParkingSlot(
                    id=slot_id,
                    garage_id=garage_id,
                    section=section,
                    row=row,
                    column=column,
                    hourly_rate=hourly_rate,
                    is_booked=False,  # Will be set later
                    booking_id=None,
                    booking_end_time=None
                )
                self.slots[garage_id][section].append(slot)
                all_slots.append(slot)
                slot_index += 1
        
        # Randomly mark 'occupied' number of slots as booked
        if occupied > 0 and occupied <= len(all_slots):
            booked_slots = random.sample(all_slots, occupied)
            for slot in booked_slots:
                slot.is_booked = True
                slot.booking_id = f"init-{uuid.uuid4()}"  # Fake booking ID for initial occupied slots

    def get_all_garages(self) -> List[Garage]:
        return list(self.garages.values())

    def get_garage(self, garage_id: str) -> Optional[Garage]:
        return self.garages.get(garage_id)

    def update_garage(self, garage_id: str, occupied: Optional[int] = None, status: Optional[str] = None) -> Optional[Garage]:
        garage = self.garages.get(garage_id)
        if not garage:
            return None
        
        if occupied is not None:
            if occupied < 0 or occupied > garage.capacity:
                raise ValueError(f"Occupied must be between 0 and {garage.capacity}")
            garage.occupied = occupied
            # Auto-update status if needed
            if occupied == garage.capacity:
                garage.status = "FULL"
            elif occupied < garage.capacity and garage.status == "FULL":
                garage.status = "OPEN"
        
        if status is not None:
            garage.status = status
        
        garage.updated_at = datetime.now()
        return garage

    def get_garage_slots(self, garage_id: str, section: Optional[str] = None) -> Dict[str, List[ParkingSlot]]:
        if garage_id not in self.slots:
            return {}
        
        if section:
            return {section: self.slots[garage_id].get(section, [])}
        return self.slots[garage_id]

    def get_slot(self, slot_id: str) -> Optional[ParkingSlot]:
        for garage_id, sections in self.slots.items():
            for section, slots in sections.items():
                for slot in slots:
                    if slot.id == slot_id:
                        return slot
        return None

    def create_booking(self, garage_id: str, slot_id: str, duration_hours: int, user_id: str) -> Booking:
        slot = self.get_slot(slot_id)
        if not slot:
            raise ValueError(f"Slot {slot_id} not found")
        
        if slot.is_booked:
            raise ValueError(f"Slot {slot_id} is already booked")
        
        if slot.garage_id != garage_id:
            raise ValueError(f"Slot {slot_id} does not belong to garage {garage_id}")
        
        if duration_hours <= 0:
            raise ValueError("Duration must be greater than 0")
        
        # Create booking
        booking_id = str(uuid.uuid4())
        start_time = datetime.now()
        end_time = start_time + timedelta(hours=duration_hours)
        total_price = duration_hours * slot.hourly_rate
        
        booking = Booking(
            id=booking_id,
            user_id=user_id,
            garage_id=garage_id,
            slot_id=slot_id,
            duration_hours=duration_hours,
            start_time=start_time,
            end_time=end_time,
            total_price=total_price,
            status="ACTIVE",
            created_at=start_time
        )
        
        # Mark slot as booked
        slot.is_booked = True
        slot.booking_id = booking_id
        slot.booking_end_time = end_time
        
        # Update garage occupied count
        garage = self.garages[garage_id]
        garage.occupied += 1
        if garage.occupied >= garage.capacity:
            garage.status = "FULL"
        garage.updated_at = datetime.now()
        
        self.bookings[booking_id] = booking
        return booking

    def get_user_bookings(self, user_id: str) -> List[Booking]:
        return [b for b in self.bookings.values() if b.user_id == user_id]

    def get_booking(self, booking_id: str) -> Optional[Booking]:
        return self.bookings.get(booking_id)

    def cancel_booking(self, booking_id: str, user_id: str) -> bool:
        booking = self.bookings.get(booking_id)
        if not booking:
            return False
        
        if booking.user_id != user_id:
            raise ValueError("Booking does not belong to user")
        
        if booking.status != "ACTIVE":
            return False
        
        # Mark booking as cancelled
        booking.status = "CANCELLED"
        
        # Free up slot
        slot = self.get_slot(booking.slot_id)
        if slot:
            slot.is_booked = False
            slot.booking_id = None
            slot.booking_end_time = None
        
        # Update garage occupied count
        garage = self.garages[booking.garage_id]
        garage.occupied = max(0, garage.occupied - 1)
        if garage.occupied < garage.capacity and garage.status == "FULL":
            garage.status = "OPEN"
        garage.updated_at = datetime.now()
        
        return True

    def check_expired_bookings(self):
        """Check and expire bookings that have passed their end_time"""
        now = datetime.now()
        for booking in self.bookings.values():
            if booking.status == "ACTIVE" and booking.end_time < now:
                booking.status = "EXPIRED"
                
                # Free up slot
                slot = self.get_slot(booking.slot_id)
                if slot:
                    slot.is_booked = False
                    slot.booking_id = None
                    slot.booking_end_time = None
                
                # Update garage occupied count
                garage = self.garages[booking.garage_id]
                garage.occupied = max(0, garage.occupied - 1)
                if garage.occupied < garage.capacity and garage.status == "FULL":
                    garage.status = "OPEN"
                garage.updated_at = datetime.now()

# Global data store instance
store = DataStore()
