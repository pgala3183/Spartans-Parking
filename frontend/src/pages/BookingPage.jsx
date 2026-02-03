import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useGarage } from '../hooks/useGarages'
import { useGarageSlots } from '../hooks/useSlots'
import { useCreateBooking } from '../hooks/useBookings'
import { useSession } from '../contexts/SessionContext'
import SlotGrid from '../components/SlotGrid'
import StatusBadge from '../components/StatusBadge'

const BookingPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { userId } = useSession()
  const { data: garage, isLoading: garageLoading } = useGarage(id)
  const { data: slotsData, isLoading: slotsLoading } = useGarageSlots(id)
  const createBooking = useCreateBooking()

  const [selectedSlotId, setSelectedSlotId] = useState(null)
  const [durationHours, setDurationHours] = useState(2)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const slots = slotsData || {}

  const selectedSlot = selectedSlotId
    ? Object.values(slots)
        .flat()
        .find((s) => s.id === selectedSlotId)
    : null

  const totalPrice = selectedSlot
    ? (durationHours * selectedSlot.hourly_rate).toFixed(2)
    : '0.00'

  const startTime = new Date()
  const endTime = new Date(startTime.getTime() + durationHours * 60 * 60 * 1000)

  const handleBooking = async () => {
    if (!selectedSlotId || !userId) return

    setIsSubmitting(true)
    try {
      const booking = await createBooking.mutateAsync({
        garageId: id,
        slotId: selectedSlotId,
        durationHours,
        userId,
      })
      navigate(`/bookings`, { state: { bookingId: booking.id } })
    } catch (error) {
      alert(`Error creating booking: ${error.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (garageLoading || slotsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading booking page...</p>
        </div>
      </div>
    )
  }

  if (!garage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Garage not found</p>
          <Link
            to="/"
            className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Back to Map
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Link
            to={`/garage/${id}`}
            className="inline-flex items-center text-indigo-600 hover:text-indigo-700 mb-4"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to {garage.name}
          </Link>
          <h1 className="text-4xl font-bold text-gray-800">Book Parking</h1>
          <p className="text-gray-600 mt-2">{garage.name}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Slot Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Select a Parking Slot
              </h2>
              <SlotGrid
                slots={slots}
                selectedSlotId={selectedSlotId}
                onSlotSelect={setSelectedSlotId}
                durationHours={durationHours}
              />
            </div>
          </div>

          {/* Right Column - Booking Details */}
          <div className="space-y-6">
            {/* Duration Selector */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Duration
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {[1, 2, 4, 8].map((hours) => (
                  <button
                    key={hours}
                    onClick={() => setDurationHours(hours)}
                    className={`px-4 py-2 rounded-lg font-medium ${
                      durationHours === hours
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {hours}h
                  </button>
                ))}
              </div>
              <input
                type="number"
                min="1"
                max="24"
                value={durationHours}
                onChange={(e) => {
                  const val = parseInt(e.target.value) || 1
                  setDurationHours(Math.max(1, Math.min(24, val)))
                }}
                className="mt-4 w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Custom hours"
              />
            </div>

            {/* Booking Summary */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Booking Summary
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Garage</p>
                  <p className="font-semibold text-gray-800">{garage.name}</p>
                </div>
                {selectedSlot ? (
                  <>
                    <div>
                      <p className="text-sm text-gray-600">Slot</p>
                      <p className="font-semibold text-gray-800">
                        {selectedSlot.section}, {selectedSlot.row}
                        {selectedSlot.column}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Hourly Rate</p>
                      <p className="font-semibold text-gray-800">
                        ${selectedSlot.hourly_rate}/hr
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-yellow-600">
                    Please select a slot
                  </p>
                )}
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="font-semibold text-gray-800">
                    {durationHours} hour{durationHours !== 1 ? 's' : ''}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Start Time</p>
                  <p className="font-semibold text-gray-800">
                    {startTime.toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">End Time</p>
                  <p className="font-semibold text-gray-800">
                    {endTime.toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-sm text-gray-600">Total Price</p>
                  <p className="text-2xl font-bold text-indigo-600">
                    ${totalPrice}
                  </p>
                </div>
              </div>
            </div>

            {/* Confirm Button */}
            <button
              onClick={handleBooking}
              disabled={!selectedSlotId || isSubmitting}
              className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Processing...' : 'Confirm Booking'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingPage
