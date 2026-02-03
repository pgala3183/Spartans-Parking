import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useSession } from '../contexts/SessionContext'
import { useUserBookings } from '../hooks/useBookings'

const CurrentBookings = () => {
    const { userId } = useSession()
    const { data: bookings, isLoading } = useUserBookings(userId)

    if (isLoading) return null

    const activeBookings = bookings?.filter((b) => b.status === 'ACTIVE') || []

    if (activeBookings.length === 0) return null

    const formatDateTime = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        })
    }

    const getTimeRemaining = (booking) => {
        const endTime = new Date(booking.end_time)
        const now = new Date()
        const diff = endTime - now
        if (diff <= 0) return 'Expired'
        const hours = Math.floor(diff / (1000 * 60 * 60))
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        if (hours > 0) return `${hours}h ${minutes}m remaining`
        return `${minutes}m remaining`
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8 max-w-5xl mx-auto"
        >
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-indigo-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                            <svg
                                className="w-5 h-5 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                                />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800">
                            Current Bookings
                        </h2>
                    </div>
                    <Link
                        to="/bookings"
                        className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm flex items-center gap-1 transition-colors"
                    >
                        View All
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {activeBookings.slice(0, 3).map((booking, index) => {
                        const slotInfo =
                            booking.slot_row && booking.slot_column
                                ? `${booking.slot_row}${booking.slot_column}`
                                : booking.slot_id
                                    ? booking.slot_id.split('-').pop()
                                    : 'N/A'

                        return (
                            <motion.div
                                key={booking.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * index }}
                                className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-4 border border-indigo-200"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">
                                            {booking.garage_id.charAt(0).toUpperCase() +
                                                booking.garage_id.slice(1)}{' '}
                                            Garage
                                        </h3>
                                        <p className="text-sm text-gray-600">Slot {slotInfo}</p>
                                    </div>
                                    <div className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                                        Active
                                    </div>
                                </div>

                                <div className="space-y-1.5 text-sm">
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <svg
                                            className="w-4 h-4 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                        <span className="font-medium text-indigo-600">
                                            {getTimeRemaining(booking)}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <svg
                                            className="w-4 h-4 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                            />
                                        </svg>
                                        <span>Until {formatDateTime(booking.end_time)}</span>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

                {activeBookings.length > 3 && (
                    <div className="mt-4 text-center">
                        <Link
                            to="/bookings"
                            className="text-indigo-600 hover:text-indigo-700 font-medium text-sm"
                        >
                            +{activeBookings.length - 3} more booking
                            {activeBookings.length - 3 !== 1 ? 's' : ''}
                        </Link>
                    </div>
                )}
            </div>
        </motion.div>
    )
}

export default CurrentBookings
