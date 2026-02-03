import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * SimpleGarageCard - A visually rich card component that displays parking garage information
 * with real-time availability data, hover effects, and background imagery.
 * 
 * @param {Object} garage - Garage data object containing id, name, capacity, and occupied count
 * @param {number} delay - Animation delay in seconds for staggered card appearance
 * @param {string} photoUrl - Background image URL for the garage
 * @param {string} description - Descriptive text about the garage location and features
 */
const SimpleGarageCard = ({ garage, delay = 0, photoUrl, description }) => {
    const [isHovered, setIsHovered] = useState(false)
    const navigate = useNavigate()

    const available = garage.capacity - garage.occupied
    const occupancyPercent = (garage.occupied / garage.capacity) * 100

    // Determine status
    const getStatus = () => {
        if (occupancyPercent >= 95) return { label: 'Full', color: '#FF3B30', bg: 'rgba(255, 59, 48, 0.1)' }
        if (occupancyPercent >= 70) return { label: 'Limited', color: '#FF9500', bg: 'rgba(255, 149, 0, 0.1)' }
        return { label: 'Available', color: '#34C759', bg: 'rgba(52, 199, 89, 0.1)' }
    }

    const status = getStatus()

    const handleClick = () => {
        navigate(`/garage/${garage.id}/book`)
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleClick}
            className="relative overflow-hidden cursor-pointer group"
            style={{
                height: '420px',
                borderRadius: '24px',
                backgroundColor: 'white',
                boxShadow: isHovered
                    ? '0 20px 60px rgba(0, 0, 0, 0.15)'
                    : '0 8px 24px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
            }}
        >
            {/* Background Photo - Always Visible */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: photoUrl ? `url(${photoUrl})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                {/* Dark overlay - lighter on hover to brighten the image */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black/75"
                    animate={{
                        opacity: isHovered ? 0.7 : 0.85
                    }}
                    transition={{ duration: 0.3 }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-between p-8">
                {/* Top Section - Garage Name & Icon */}
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <div
                            className="w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm"
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                border: '2px solid rgba(255, 255, 255, 0.3)',
                            }}
                        >
                            <span className="text-2xl">🅿️</span>
                        </div>
                        <h2 className="text-2xl font-bold text-white">
                            {garage.name}
                        </h2>
                    </div>

                    {/* Description - Always visible but more prominent on hover */}
                    <motion.p
                        animate={{
                            opacity: isHovered ? 1 : 0.9,
                        }}
                        transition={{ duration: 0.3 }}
                        className="text-white/90 text-sm leading-relaxed mb-4"
                    >
                        {description}
                    </motion.p>
                </div>

                {/* Bottom Section - Availability */}
                <div>
                    {/* Available Spots - Large Number */}
                    <div className="mb-4">
                        <motion.div
                            className="text-7xl font-black mb-2 text-white"
                            animate={{
                                scale: isHovered ? 1.05 : 1
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            {available}
                        </motion.div>
                        <div className="text-sm font-medium text-white/90">
                            Available Spots
                        </div>
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center justify-between">
                        <div
                            className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300"
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                color: 'white',
                                border: '2px solid rgba(255, 255, 255, 0.4)',
                                backdropFilter: 'blur(10px)',
                            }}
                        >
                            ● {status.label}
                        </div>

                        {/* Capacity Info */}
                        <div className="text-sm font-medium text-white/80">
                            {garage.occupied} / {garage.capacity}
                        </div>
                    </div>
                </div>
            </div>

            {/* Hover Indicator */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                    opacity: isHovered ? 1 : 0,
                    scale: isHovered ? 1 : 0.8
                }}
                className="absolute bottom-6 right-6 z-20"
            >
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
                    <span className="text-white text-xl">→</span>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default SimpleGarageCard
