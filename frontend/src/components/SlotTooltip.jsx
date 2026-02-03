import { motion } from 'framer-motion'

const SlotTooltip = ({ slot, durationHours, position = 'top' }) => {
  const formatTime = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  const getTimeRemaining = () => {
    if (!slot.booking_end_time) return ''
    const endTime = new Date(slot.booking_end_time)
    const now = new Date()
    const diff = endTime - now
    if (diff <= 0) return 'Available now'
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  const calculatePrice = () => {
    if (!durationHours) return slot.hourly_rate
    return (durationHours * slot.hourly_rate).toFixed(2)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: position === 'top' ? 10 : -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: position === 'top' ? 10 : -10 }}
      className="w-48 bg-white rounded-lg shadow-xl p-3 border border-gray-200"
      style={{ 
        transform: 'none',
        transformOrigin: 'center'
      }}
    >
      <div className="text-center">
        <div className="font-semibold text-gray-800 mb-1">
          Slot {slot.row}
          {slot.column}
        </div>
        {slot.is_booked ? (
          <>
            <div className="text-xs text-red-600 font-medium mb-1">
              Booked
            </div>
            <div className="text-xs text-gray-600">
              Until: {formatTime(slot.booking_end_time)}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Available in: {getTimeRemaining()}
            </div>
          </>
        ) : (
          <>
            <div className="text-xs text-green-600 font-medium mb-1">
              Available
            </div>
            <div className="text-sm font-semibold text-indigo-600">
              ${slot.hourly_rate}/hr
            </div>
            {durationHours > 0 && (
              <div className="text-xs text-gray-600 mt-1">
                Total: ${calculatePrice()} ({durationHours}h)
              </div>
            )}
          </>
        )}
      </div>
      {/* Arrow */}
      <div
        className={`absolute ${
          position === 'top' ? 'top-full' : 'bottom-full'
        } left-1/2 transform -translate-x-1/2 -mt-1`}
        style={{ transform: 'translateX(-50%)' }}
      >
        <div className="w-3 h-3 bg-white border-r border-b border-gray-200 rotate-45"></div>
      </div>
    </motion.div>
  )
}

export default SlotTooltip
