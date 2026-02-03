import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  fetchUserBookings,
  fetchBookingById,
  createBooking,
  cancelBooking,
} from '../services/api'

export const useUserBookings = (userId) => {
  return useQuery({
    queryKey: ['bookings', userId],
    queryFn: () => fetchUserBookings(userId),
    enabled: !!userId,
  })
}

export const useBooking = (bookingId) => {
  return useQuery({
    queryKey: ['bookings', bookingId],
    queryFn: () => fetchBookingById(bookingId),
    enabled: !!bookingId,
  })
}

export const useCreateBooking = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ garageId, slotId, durationHours, userId }) =>
      createBooking(garageId, slotId, durationHours, userId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['bookings', variables.userId] })
      queryClient.invalidateQueries({ queryKey: ['garages'] })
      queryClient.invalidateQueries({ queryKey: ['garages', variables.garageId] })
      queryClient.invalidateQueries({ queryKey: ['slots', variables.garageId] })
    },
  })
}

export const useCancelBooking = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ bookingId, userId }) => cancelBooking(bookingId, userId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['bookings', variables.userId] })
      queryClient.invalidateQueries({ queryKey: ['bookings', variables.bookingId] })
      queryClient.invalidateQueries({ queryKey: ['garages'] })
      queryClient.invalidateQueries({ queryKey: ['slots'] })
    },
  })
}
