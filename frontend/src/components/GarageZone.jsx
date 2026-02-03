import { motion } from 'framer-motion'
import { useState, useMemo } from 'react'

const GarageZone = ({
  id,
  name,
  points,
  available,
  capacity,
  status,
  onHover,
  onLeave,
  onClick,
  isSelected,
  isPulsing,
  mousePosition,
  hoveredGarageId
}) => {
  const [isHovered, setIsHovered] = useState(false)
  const isOtherHovered = hoveredGarageId && hoveredGarageId !== id

  const occupancyPercent = capacity > 0 ? (available / capacity) * 100 : 0

  // Color coding based on status - Green/Yellow/Red system with stronger fills
  const getStatusColor = () => {
    if (status === 'FULL' || occupancyPercent < 10) {
      return {
        fill: 'rgba(239, 68, 68, 0.82)',
        stroke: '#dc2626',
        glow: '#ef4444',
        glowIntensity: 'rgba(239, 68, 68, 0.9)',
        shadowColor: 'rgba(220, 38, 38, 0.6)'
      } // Red
    } else if (occupancyPercent < 30) {
      return {
        fill: 'rgba(234, 179, 8, 0.82)',
        stroke: '#ca8a04',
        glow: '#eab308',
        glowIntensity: 'rgba(234, 179, 8, 0.9)',
        shadowColor: 'rgba(202, 138, 4, 0.6)'
      } // Yellow
    } else {
      return {
        fill: 'rgba(34, 197, 94, 0.82)',
        stroke: '#16a34a',
        glow: '#22c55e',
        glowIntensity: 'rgba(34, 197, 94, 0.9)',
        shadowColor: 'rgba(22, 163, 74, 0.6)'
      } // Green
    }
  }

  const colors = getStatusColor()
  const statusText = status === 'FULL' || occupancyPercent < 10 ? 'FULL'
    : occupancyPercent < 30 ? 'LIMITED'
      : 'AVAILABLE'

  // Calculate center for label positioning
  const labelCenter = useMemo(() => {
    const pointArray = points.split(' ').filter(p => p.trim())
    const center = pointArray.reduce((acc, point) => {
      const coords = point.split(',').map(Number)
      if (coords.length === 2 && !isNaN(coords[0]) && !isNaN(coords[1])) {
        acc.x += coords[0]
        acc.y += coords[1]
        acc.count++
      }
      return acc
    }, { x: 0, y: 0, count: 0 })

    if (center.count > 0) {
      center.x /= center.count
      center.y /= center.count
    }
    return center
  }, [points])

  // Calculate distances (memoized)
  const distances = useMemo(() => {
    const calculateDistance = (point1, point2) => {
      const dx = point1.x - point2.x
      const dy = point1.y - point2.y
      return Math.round(Math.sqrt(dx * dx + dy * dy) * 0.5)
    }

    return {
      studentUnion: labelCenter.count > 0 ? calculateDistance(labelCenter, { x: 200, y: 175 }) : 0,
      library: labelCenter.count > 0 ? calculateDistance(labelCenter, { x: 490, y: 260 }) : 0
    }
  }, [labelCenter])

  const handleMouseEnter = (e) => {
    setIsHovered(true)
    onHover({
      garage: { id, name, available, capacity, status: statusText, distances },
      position: { x: e.clientX, y: e.clientY }
    })
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    onLeave()
  }

  return (
    <g>
      {/* Radial glow behind garage */}
      <defs>
        <radialGradient id={`glow-${id}`} cx="50%" cy="50%">
          <stop offset="0%" stopColor={colors.glowIntensity} stopOpacity="0.6" />
          <stop offset="50%" stopColor={colors.glowIntensity} stopOpacity="0.3" />
          <stop offset="100%" stopColor={colors.glowIntensity} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Garage group - lifts and scales together on hover */}
      <motion.g
        animate={{
          scale: isHovered ? 1.08 : 1,
          y: isHovered ? -5 : 0,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{ willChange: isHovered ? 'transform' : 'auto' }}
      >
        {/* Simple glow layer - no expensive filters */}
        <motion.polygon
          points={points}
          fill={`url(#glow-${id})`}
          opacity={isHovered ? 0.8 : isPulsing ? 0.7 : isOtherHovered ? 0.2 : 0.5}
          animate={{
            opacity: isPulsing
              ? [0.7, 0.9, 0.7]
              : isHovered
                ? 0.8
                : isOtherHovered
                  ? 0.2
                  : 0.5,
          }}
          transition={{ duration: isPulsing ? 2 : 0.2, ease: "easeOut", repeat: isPulsing ? Infinity : 0 }}
        />

        {/* Shadow layer for depth - enhanced on hover */}
        <motion.polygon
          points={points}
          fill={colors.shadowColor}
          opacity={isHovered ? 0.75 : isOtherHovered ? 0.15 : 0.5}
          transform={isHovered ? "translate(0, 8)" : "translate(0, 5)"}
          animate={{
            opacity: isHovered ? 0.75 : isOtherHovered ? 0.15 : 0.5,
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        />
        <motion.polygon
          points={points}
          fill={colors.fill}
          fillOpacity={isHovered ? 1 : isOtherHovered ? 0.5 : 1}
          stroke={colors.stroke}
          strokeWidth={isSelected ? 7 : isHovered ? 6 : 5}
          strokeOpacity={1}
          className="cursor-pointer"
          onClick={onClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{
            filter: `drop-shadow(0 4px 8px ${colors.shadowColor})`,
          }}
          animate={{
            fillOpacity: isHovered ? 1 : isOtherHovered ? 0.5 : 1,
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          whileTap={{ scale: 0.98 }}
        />

        {/* Texture overlay - subtle, dimmed when other is hovered */}
        <motion.polygon
          points={points}
          fill={colors.fill} // Using fill color directly instead of pattern
          opacity={isOtherHovered ? 0.1 : 0.2}
          pointerEvents="none"
          animate={{
            opacity: isOtherHovered ? 0.1 : 0.2,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        />

        {/* Pulsing animation for highest availability */}
        {isPulsing && !isHovered && (
          <motion.polygon
            points={points}
            fill="transparent"
            stroke={colors.glow}
            strokeWidth={2}
            opacity={0.5}
            animate={{
              opacity: [0.5, 0.2, 0.5],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}
      </motion.g>

      {/* Parking Icon - P symbol above badge */}
      {labelCenter.count > 0 && (
        <g>
          {/* Parking icon circle background */}
          <motion.circle
            cx={labelCenter.x}
            cy={labelCenter.y - 40}
            r="16"
            fill={colors.stroke}
            opacity={isHovered ? 1 : isOtherHovered ? 0.6 : 0.9}
            animate={{
              opacity: isHovered ? 1 : isOtherHovered ? 0.6 : 0.9,
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{
              filter: isHovered
                ? `drop-shadow(0 0 12px ${colors.glow}) drop-shadow(0 3px 6px rgba(0,0,0,0.4))`
                : `drop-shadow(0 0 6px ${colors.glow}) drop-shadow(0 2px 4px rgba(0,0,0,0.3))`,
            }}
          />
          {/* Inner white circle */}
          <circle
            cx={labelCenter.x}
            cy={labelCenter.y - 40}
            r="13"
            fill="white"
            opacity={isOtherHovered ? 0.6 : 1}
          />
          {/* P letter */}
          <text
            x={labelCenter.x}
            y={labelCenter.y - 40}
            className="pointer-events-none select-none"
            fill={colors.stroke}
            fontSize="18"
            fontWeight="900"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{
              opacity: isOtherHovered ? 0.6 : 1,
            }}
          >
            P
          </text>
        </g>
      )}

      {/* Pill-shaped badge for label - fully inside shape with high contrast */}
      {labelCenter.count > 0 && (
        <g>
          {/* Outer glow for badge */}
          <motion.ellipse
            cx={labelCenter.x}
            cy={labelCenter.y}
            rx="65"
            ry="20"
            fill={colors.glow}
            opacity={isHovered ? 0.5 : isOtherHovered ? 0.08 : 0.25}
            className="pointer-events-none"
            animate={{
              opacity: isHovered ? 0.5 : isOtherHovered ? 0.08 : 0.25,
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          />
          {/* Badge background with strong contrast */}
          <motion.rect
            x={labelCenter.x - 60}
            y={labelCenter.y - 18}
            width="120"
            height="36"
            rx="18"
            fill="rgba(0, 0, 0, 0.92)"
            stroke={colors.stroke}
            strokeWidth="3"
            strokeOpacity={1}
            className="pointer-events-none"
            style={{
              filter: isHovered
                ? `drop-shadow(0 5px 10px rgba(0,0,0,0.8)) drop-shadow(0 0 16px ${colors.glow})`
                : `drop-shadow(0 4px 8px rgba(0,0,0,0.7)) drop-shadow(0 0 10px ${colors.glow})`,
            }}
            animate={{
              opacity: isHovered ? 1 : isOtherHovered ? 0.65 : 0.95,
              scale: isHovered ? 1.12 : 1,
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          />
          {/* Badge text - bold and high contrast */}
          <text
            x={labelCenter.x}
            y={labelCenter.y}
            className="pointer-events-none select-none"
            fill="white"
            fontSize="18"
            fontWeight="900"
            textAnchor="middle"
            dominantBaseline="middle"
            letterSpacing="2.5px"
            style={{
              textShadow: `0 2px 8px rgba(0,0,0,1), 0 0 14px ${colors.glow}, 0 1px 4px rgba(0,0,0,0.8)`,
              filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.7))',
            }}
          >
            {name.toUpperCase()}
          </text>
        </g>
      )}
    </g>
  )
}

export default GarageZone
