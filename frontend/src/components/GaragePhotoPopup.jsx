import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import StatusBadge from './StatusBadge'

const GaragePhotoPopup = ({ garage, isVisible, position, onClose }) => {
  if (!garage) return null

  const available = garage.capacity - garage.occupied

  // Garage photo URLs - fallback order: local > googleImage > fallback
  // Add actual garage photos to public/garages/ folder (north-garage.jpg, west-garage.jpg, south-garage.jpg)
  const garagePhotos = {
    north: {
      local: '/garages/north-garage.jpg',
      googleImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
      fallback: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80',
    },
    west: {
      local: '/garages/west-garage.jpg',
      googleImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
      fallback: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80',
    },
    south: {
      local: '/garages/south-garage.jpg',
      googleImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
      fallback: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80',
    },
  }

  const photoConfig = garagePhotos[garage.id] || garagePhotos.north
  const [photoUrl, setPhotoUrl] = useState(photoConfig.local)

  // Determine popup position to avoid going off-screen
  const getPopupStyle = () => {
    const topPercent = parseFloat(position.top) || 0
    const leftPercent = parseFloat(position.left) || 0
    
    // Position above the marker by default
    let transform = 'translate(-50%, -100%)'
    let marginTop = '-15px'
    
    // If too close to top, show below instead
    if (topPercent < 25) {
      transform = 'translate(-50%, 0)'
      marginTop = '15px'
    }
    
    // Adjust horizontal position if too close to edges
    let leftAdjust = '50%'
    if (leftPercent < 20) {
      leftAdjust = '0%'
      transform = 'translate(0, -100%)'
    } else if (leftPercent > 80) {
      leftAdjust = '100%'
      transform = 'translate(-100%, -100%)'
    }
    
    return {
      top: position.top,
      left: position.left,
      transform: transform.replace('-50%', `-${leftAdjust}`),
      marginTop,
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          transition={{ duration: 0.2 }}
          className="absolute z-50 pointer-events-auto"
          style={getPopupStyle()}
        >
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden w-80 border-2 border-indigo-200">
            {/* Garage Photo */}
            <div className="relative h-48 bg-gradient-to-br from-indigo-500 to-purple-600 overflow-hidden">
              <img
                src={photoUrl}
                alt={garage.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  if (photoUrl === photoConfig.local && photoConfig.googleImage) {
                    setPhotoUrl(photoConfig.googleImage)
                  } else if (photoUrl === photoConfig.googleImage || !photoConfig.googleImage) {
                    setPhotoUrl(photoConfig.fallback)
                  } else {
                    e.target.style.display = 'none'
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end">
                <div className="p-4 w-full">
                  <h3 className="text-white font-bold text-lg mb-1">{garage.name}</h3>
                  <StatusBadge status={garage.status} />
                </div>
              </div>
            </div>

            {/* Garage Info */}
            <div className="p-4 bg-white">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Available Spots</span>
                  <span className="text-lg font-bold text-indigo-600">{available}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Capacity</span>
                  <span className="text-sm font-semibold text-gray-800">{garage.capacity}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Occupied</span>
                  <span className="text-sm font-semibold text-gray-800">{garage.occupied}</span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <button
                    onClick={onClose}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                  >
                    View Details & Book
                  </button>
                </div>
              </div>
            </div>

            <div 
              className="absolute left-1/2 transform -translate-x-1/2"
              style={{
                bottom: parseFloat(position.top) < 25 ? 'auto' : '0',
                top: parseFloat(position.top) < 25 ? '0' : 'auto',
                transform: parseFloat(position.top) < 25 
                  ? 'translate(-50%, -100%)' 
                  : 'translate(-50%, 100%)',
              }}
            >
              <div 
                className={`w-4 h-4 bg-white border-2 border-indigo-200 rotate-45 ${
                  parseFloat(position.top) < 25 ? 'border-t-0 border-l-0' : 'border-b-0 border-r-0'
                }`}
              ></div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default GaragePhotoPopup
