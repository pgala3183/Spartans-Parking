// Booking type definitions
export const BookingShape = {
  id: String,
  user_id: String,
  garage_id: String,
  slot_id: String,
  duration_hours: Number,
  start_time: String,
  end_time: String,
  total_price: Number,
  status: String, // "ACTIVE", "EXPIRED", "CANCELLED"
  created_at: String,
}
