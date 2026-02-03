import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import StatusBadge from './StatusBadge'

const GarageMarker = ({ garage, position, onClick }) => {
  const [isHovered, setIsHovered] = useState(false)
  const available = garage.capacity - garage.occupied

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick()
    }
  }

  return (
    <div className="relative">
      <motion.button
        onClick={onClick}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-full"
        aria-label={`${garage.name} - ${available} spots available`}
        aria-describedby={`garage-tooltip-${garage.id}`}
      >
        {/* Marker - Clean Parking Garage Badge */}
        <motion.div
          className={`px-5 py-4 rounded-lg flex flex-col items-center justify-center text-white font-bold shadow-2xl border-3 border-white min-w-[110px] backdrop-blur-sm ${
            garage.status === 'OPEN'
              ? 'bg-green-600'
              : garage.status === 'FULL'
              ? 'bg-red-600'
              : 'bg-gray-600'
          }`}
          animate={{
            boxShadow: isHovered
              ? [
                  '0 0 0 0 rgba(99, 102, 241, 0.4)',
                  '0 0 0 20px rgba(99, 102, 241, 0)',
                  '0 0 0 0 rgba(99, 102, 241, 0)',
                ]
              : '0 4px 12px rgba(0, 0, 0, 0.4)',
            scale: isHovered ? 1.15 : 1,
          }}
          transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0 }}
        >
          <svg className="w-10 h-10 mb-1.5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
          </svg>
          <span className="text-xs font-bold tracking-wide">PARKING</span>
          <span className="text-[11px] mt-1 font-semibold">{garage.name.split(' ')[0]}</span>
        </motion.div>

        {/* Tooltip */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              id={`garage-tooltip-${garage.id}`}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 w-56 bg-white rounded-xl shadow-2xl p-5 z-30 border border-gray-100"
            >
              <div className="text-center">
                <h3 className="font-bold text-gray-800 mb-2">{garage.name}</h3>
                <div className="mb-2">
                  <StatusBadge status={garage.status} />
                </div>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-indigo-600">{available}</span> spots available
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Capacity: {garage.capacity}
                </p>
              </div>
              {/* Tooltip Arrow */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                <div className="w-3 h-3 bg-white rotate-45 border-r border-b border-gray-200"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}

export default GarageMarker
