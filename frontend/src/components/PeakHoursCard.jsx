import { motion } from 'framer-motion'

const PeakHoursCard = () => {
    const hours = Array.from({ length: 24 }, (_, i) => i)

    // Mock busy data - higher percentage = more busy
    const getBusyLevel = (hour) => {
        if (hour >= 8 && hour <= 10) return 80 + Math.random() * 20  // Morning rush
        if (hour >= 14 && hour <= 16) return 85 + Math.random() * 15  // Afternoon peak
        if (hour >= 11 && hour <= 13) return 60 + Math.random() * 20  //Lunch
        if (hour >= 17 && hour <= 18) return 70 + Math.random() * 15  // Evening
        return Math.random() * 40  // Off-peak
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="h-full"
            style={{
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.8)',
                boxShadow: `
          0 8px 32px rgba(0, 0, 0, 0.08),
          0 2px 8px rgba(0, 0, 0, 0.04),
          inset 0 1px 0 rgba(255, 255, 255, 0.9)
        `,
                padding: '24px',
            }}
        >
            <h3 className="text-lg font-bold text-gray-800 mb-3">Peak Hours</h3>
            <p className="text-xs text-gray-600 mb-4">Average occupancy by hour</p>

            <div className="grid grid-cols-12 gap-1.5">
                {hours.map((hour) => {
                    const busyLevel = getBusyLevel(hour)
                    const getColor = () => {
                        if (busyLevel > 80) return '#FF3B30'
                        if (busyLevel > 60) return '#FF9500'
                        if (busyLevel > 40) return '#FFCC00'
                        return '#34C759'
                    }

                    return (
                        <motion.div
                            key={hour}
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ delay: 0.8 + hour * 0.02, duration: 0.3 }}
                            className="group relative cursor-pointer"
                            style={{ transformOrigin: 'bottom' }}
                        >
                            <div
                                className="w-full rounded-t transition-all duration-200 group-hover:opacity-80"
                                style={{
                                    height: `${Math.max(busyLevel, 20)}px`,
                                    backgroundColor: getColor(),
                                    opacity: 0.8,
                                }}
                            />
                            <div className="text-[8px] text-center text-gray-600 mt-1 font-medium">
                                {hour.toString().padStart(2, '0')}
                            </div>

                            {/* Tooltip */}
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                                    {hour}:00 - {Math.round(busyLevel)}%
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </motion.div>
    )
}

export default PeakHoursCard
