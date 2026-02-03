import { motion } from 'framer-motion'

const SlotCard = ({ slot, isSelected, onSelect, durationHours }) => {
  const handleClick = () => {
    if (!slot.is_booked) {
      onSelect()
    }
  }

  const getSlotLabel = () => {
    return `${slot.row}${slot.column}`
  }

  return (
    <motion.button
      onClick={handleClick}
      disabled={slot.is_booked}
      className={`
        w-full h-8 rounded-sm border-2 transition-all
        ${slot.is_booked
          ? 'bg-gray-300 border-gray-400 cursor-not-allowed opacity-95'
          : isSelected
            ? 'bg-indigo-300 border-indigo-600 ring-2 ring-indigo-400 shadow-lg z-20'
            : 'bg-white border-gray-400 hover:bg-green-200 hover:border-green-500 hover:shadow-md'
        }
      `}
      whileHover={!slot.is_booked ? { scale: 1.1 } : {}}
      whileTap={!slot.is_booked ? { scale: 0.95 } : {}}
      style={{ minWidth: '45px' }}
    >
      <div className={`text-[9px] font-bold px-1 truncate ${slot.is_booked ? 'text-gray-700' : 'text-gray-800'
        }`}>
        {getSlotLabel()}
      </div>
    </motion.button>
  )
}

export default SlotCard
