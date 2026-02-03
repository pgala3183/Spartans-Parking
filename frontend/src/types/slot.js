// ParkingSlot type definitions
export const ParkingSlotShape = {
  id: String,
  garage_id: String,
  section: String,
  row: String,
  column: Number,
  hourly_rate: Number,
  is_booked: Boolean,
  booking_id: String,
  booking_end_time: String,
}
