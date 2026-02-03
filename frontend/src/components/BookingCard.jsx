import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCancelBooking } from '../hooks/useBookings'
import { useSession } from '../contexts/SessionContext'
import StatusBadge from './StatusBadge'
import ConfirmationModal from './ConfirmationModal'

const BookingCard = ({ booking }) => {
  const { userId } = useSession()
  const cancelBooking = useCancelBooking()
  const [isCancelling, setIsCancelling] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const formatDateTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  const getTimeRemaining = () => {
    if (booking.status !== 'ACTIVE') return null
    const endTime = new Date(booking.end_time)
    const now = new Date()
    const diff = endTime - now
    if (diff <= 0) return 'Expired'
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    if (hours > 0) return `${hours}h ${minutes}m remaining`
    return `${minutes}m remaining`
  }

  const handleCancel = async () => {
    setIsCancelling(true)
    setShowModal(false)
    try {
      await cancelBooking.mutateAsync({
        bookingId: booking.id,
        userId,
      })
    } catch (error) {
      console.error('Error cancelling booking:', error)
      // Error will be shown in the UI through the mutation status
    } finally {
      setIsCancelling(false)
    }
  }

  // Get slot info from booking
  const slotInfo = booking.slot_row && booking.slot_column
    ? `${booking.slot_row}${booking.slot_column}`
    : booking.slot_id
      ? booking.slot_id.split('-').pop()
      : 'N/A'

  const slotSection = booking.slot_section || ''

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <Link
            to={`/garage/${booking.garage_id}`}
            className="text-lg font-semibold text-indigo-600 hover:text-indigo-700"
          >
            {booking.garage_id.charAt(0).toUpperCase() + booking.garage_id.slice(1)} Garage
          </Link>
          <p className="text-sm text-gray-600 mt-1">
            {slotSection && `${slotSection}, `}Slot: {slotInfo}
          </p>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      <div className="space-y-2 text-sm">
        <div>
          <span className="text-gray-600">Duration: </span>
          <span className="font-medium">{booking.duration_hours} hour{booking.duration_hours !== 1 ? 's' : ''}</span>
        </div>
        <div>
          <span className="text-gray-600">Start: </span>
          <span className="font-medium">{formatDateTime(booking.start_time)}</span>
        </div>
        <div>
          <span className="text-gray-600">End: </span>
          <span className="font-medium">{formatDateTime(booking.end_time)}</span>
        </div>
        {getTimeRemaining() && (
          <div className="text-indigo-600 font-medium">
            {getTimeRemaining()}
          </div>
        )}
        <div className="pt-2 border-t border-gray-200">
          <span className="text-gray-600">Total: </span>
          <span className="text-lg font-bold text-indigo-600">
            ${parseFloat(booking.total_price).toFixed(2)}
          </span>
        </div>
      </div>

      {booking.status === 'ACTIVE' && (
        <button
          onClick={() => setShowModal(true)}
          disabled={isCancelling}
          className="mt-4 w-full px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 disabled:opacity-50 transition-colors"
        >
          {isCancelling ? 'Cancelling...' : 'Cancel Booking'}
        </button>
      )}

      <ConfirmationModal
        isOpen={showModal}
        onConfirm={handleCancel}
        onCancel={() => setShowModal(false)}
        title="Cancel Booking?"
        message="Are you sure you want to cancel this booking? This action cannot be undone."
      />
    </motion.div>
  )
}

export default BookingCard
