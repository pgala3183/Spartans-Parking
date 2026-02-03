import { motion } from 'framer-motion'

const AvailabilityCard = ({ available, capacity }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-8 text-white"
    >
      <div className="text-center">
        <p className="text-indigo-100 text-sm font-medium mb-2">
          Available Spots
        </p>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-6xl font-bold mb-2"
        >
          {available}
        </motion.div>
        <p className="text-indigo-200 text-sm">
          out of {capacity} total
        </p>
        <div className="mt-4 h-2 bg-indigo-400/30 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(available / capacity) * 100}%` }}
            transition={{ delay: 0.4, duration: 1 }}
            className="h-full bg-white rounded-full"
          />
        </div>
      </div>
    </motion.div>
  )
}

export default AvailabilityCard
