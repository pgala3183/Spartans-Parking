import { motion } from 'framer-motion'

/**
 * RecentBookingsCard - Displays a list of recent parking bookings
 * 
 * Note: Currently uses demo data for demonstration purposes.
 * In production, this would connect to the bookings API endpoint.
 */
const RecentBookingsCard = () => {
    // Demo data - shows example booking history for UI demonstration
    const bookings = [
        { id: 1, garage: 'North Garage', date: 'Jan 26', time: '9:00 AM - 5:00 PM', status: 'active' },
        { id: 2, garage: 'West Garage', date: 'Jan 25', time: '10:00 AM - 2:00 PM', status: 'completed' },
        { id: 3, garage: 'South Garage', date: 'Jan 24', time: '8:00 AM - 12:00 PM', status: 'completed' },
    ]

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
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
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">Recent Bookings</h3>
                <button className="text-sm text-blue-600 font-semibold hover:text-blue-700">View All</button>
            </div>

            <div className="space-y-3">
                {bookings.map((booking, index) => (
                    <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                        className="flex items-center justify-between p-3 bg-white/50 rounded-xl hover:bg-white/70 transition-colors cursor-pointer"
                    >
                        <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${booking.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}`} />
                            <div>
                                <div className="font-semibold text-gray-800 text-sm">{booking.garage}</div>
                                <div className="text-xs text-gray-600">{booking.date} • {booking.time}</div>
                            </div>
                        </div>
                        <div className={`px-2.5 py-1 rounded-full text-xs font-bold ${booking.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-600'
                            }`}>
                            {booking.status === 'active' ? 'Active' : 'Completed'}
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    )
}

export default RecentBookingsCard
