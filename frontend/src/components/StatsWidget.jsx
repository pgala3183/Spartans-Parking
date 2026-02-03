import { motion } from 'framer-motion'
import { useGarageStatus } from '../hooks/useGarageStatus'

/**
 * StatsWidget - Displays real-time campus-wide parking statistics
 * 
 * Aggregates data from all garages to show:
 * - Total parking spaces across all garages
 * - Total currently available spots
 * - Peak usage hours (currently static, could be calculated from booking data)
 */
const StatsWidget = () => {
    const { data: garages } = useGarageStatus()

    const totalSpaces = garages?.reduce((sum, g) => sum + g.capacity, 0) || 0
    const totalAvailable = garages?.reduce((sum, g) => sum + (g.capacity - g.occupied), 0) || 0

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="h-full flex flex-col justify-between"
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
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Live Stats</h3>
                <div className="flex items-center gap-1.5">
                    <motion.div
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-2 h-2 rounded-full bg-green-500"
                    />
                    <span className="text-xs text-gray-600 font-medium">Live</span>
                </div>
            </div>

            {/* Total Spaces */}
            <div className="flex items-center gap-3 py-3 border-b border-gray-200">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                </div>
                <div>
                    <div className="text-2xl font-black text-gray-800">{totalSpaces}</div>
                    <div className="text-xs text-gray-600 font-medium">Total Spaces</div>
                </div>
            </div>

            {/* Available */}
            <div className="flex items-center gap-3 py-3 border-b border-gray-200">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <div>
                    <div className="text-2xl font-black text-green-600">{totalAvailable}</div>
                    <div className="text-xs text-gray-600 font-medium">Available Now</div>
                </div>
            </div>

            {/* Peak Hours */}
            <div className="flex items-center gap-3 py-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <div>
                    <div className="text-xl font-black text-gray-800">2-4 PM</div>
                    <div className="text-xs text-gray-600 font-medium">Peak Hours</div>
                </div>
            </div>
        </motion.div>
    )
}

export default StatsWidget
