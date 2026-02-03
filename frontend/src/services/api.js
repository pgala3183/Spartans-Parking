import axios from 'axios'

// Use relative URL to leverage Vite proxy, or absolute URL if VITE_API_URL is set
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
})

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      console.error('Request timeout - is the backend server running?')
    } else if (error.response) {
      console.error('API Error:', error.response.status, error.response.data)
    } else if (error.request) {
      console.error('Network Error - could not reach backend:', error.message)
    }
    return Promise.reject(error)
  }
)

// Garage endpoints
export const fetchAllGarages = async () => {
  const response = await api.get('/garages')
  return response.data
}

export const fetchGarageById = async (id) => {
  const response = await api.get(`/garages/${id}`)
  return response.data
}

export const updateGarage = async (id, data) => {
  const response = await api.patch(`/garages/${id}`, data)
  return response.data
}

// Slot endpoints
export const fetchGarageSlots = async (garageId, section = null) => {
  const params = section ? { section } : {}
  const response = await api.get(`/garages/${garageId}/slots`, { params })
  return response.data
}

// Booking endpoints
export const createBooking = async (garageId, slotId, durationHours, userId) => {
  const response = await api.post('/bookings', {
    garage_id: garageId,
    slot_id: slotId,
    duration_hours: durationHours,
    user_id: userId,
  })
  return response.data
}

export const fetchUserBookings = async (userId) => {
  const response = await api.get('/bookings', { params: { user_id: userId } })
  return response.data
}

export const fetchBookingById = async (bookingId) => {
  const response = await api.get(`/bookings/${bookingId}`)
  return response.data
}

export const cancelBooking = async (bookingId, userId) => {
  const response = await api.delete(`/bookings/${bookingId}`, {
    params: { user_id: userId },
  })
  return response.data
}

export default api
