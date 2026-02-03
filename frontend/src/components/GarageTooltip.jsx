import { motion, AnimatePresence } from 'framer-motion'

const GarageTooltip = ({ garage, position, isVisible }) => {
  if (!garage || !isVisible) return null
  
  const statusColors = {
    AVAILABLE: 'bg-green-500',
    LIMITED: 'bg-yellow-500',
    FULL: 'bg-red-500'
  }
  
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20, x: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20, x: -10 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed z-50 pointer-events-none"
          style={{
            left: `${position.x + 20}px`,
            top: `${position.y - 15}px`,
            transform: 'translateY(-100%)'
          }}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl p-5 min-w-[240px] border border-gray-200"
            style={{
              backdropFilter: 'blur(20px)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.5) inset'
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-lg text-gray-800">{garage.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColors[garage.status] || 'bg-gray-500'} text-white shadow-md`}>
                {garage.status}
              </span>
            </div>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between items-center p-2 bg-green-50 rounded-lg">
                <span className="text-gray-600 font-medium">Available Spots</span>
                <span className="font-bold text-green-600 text-lg">{garage.available}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                <span className="text-gray-600 font-medium">Capacity</span>
                <span className="font-semibold text-gray-800">{garage.capacity}</span>
              </div>
              <div className="pt-3 mt-3 border-t border-gray-200">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Walking Distances</div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-gray-600">Student Union</span>
                    </div>
                    <span className="font-bold text-blue-600">{garage.distances?.studentUnion || 0}m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <span className="text-gray-600">Library</span>
                    </div>
                    <span className="font-bold text-purple-600">{garage.distances?.library || 0}m</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
              <div className="w-4 h-4 bg-white border-r border-b border-gray-200 rotate-45 shadow-lg"></div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default GarageTooltip
