import { motion } from 'framer-motion'
import { useGarageStatus } from '../hooks/useGarageStatus'
import LoadingSpinner from '../components/LoadingSpinner'
import SimpleGarageCard from '../components/SimpleGarageCard'
import CurrentBookings from '../components/CurrentBookings'

const CampusMap = () => {
  const { data: garages, isLoading, error } = useGarageStatus()

  // Garage descriptions and photos
  const garageDetails = {
    north: {
      description: "Multi-level parking structure with easy campus access. Close to Student Union, Library, and Engineering buildings. Features covered parking and EV charging stations.",
      photo: "/assets/north-garage.png"
    },
    south: {
      description: "Open-air parking facility with quick access to athletic venues and student recreation center. Well-lit with 24/7 security patrols and visitor parking available.",
      photo: "/assets/garage-entrance.png"
    },
    west: {
      description: "Convenient parking for medical and science buildings with shuttle service to main campus. Reserved sections available with designated visitor parking areas.",
      photo: "/assets/west-garage.png"
    },
  }

  if (isLoading) {
    return <LoadingSpinner message="Loading parking information..." />
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-red-500 text-xl font-semibold mb-4">Error loading garages</div>
          <p className="text-gray-600 mb-4">{error.message}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen relative"
      style={{
        padding: '60px 24px',
      }}
    >
      {/* Background Image */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/campus-background.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Overlay for readability - reduced opacity to show background more */}
        <div className="absolute inset-0 bg-white/50" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header with SJSU Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* SJSU Logo */}
          <div className="flex justify-center mb-6">
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              src="/assets/sjsu-logo.png"
              alt="SJSU Logo"
              className="h-24 w-24 object-contain"
            />
          </div>

          {/* Title */}
          <h1 className="text-6xl font-black text-gray-900 mb-3 tracking-tight">
            Spartans Parking
          </h1>
          <p className="text-lg text-gray-600 font-medium">
            Find your spot. Park with ease.
          </p>

          {/* Real-time indicator */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-gray-500">Live Availability</span>
          </div>
        </motion.div>

        {/* Current Bookings Section */}
        <CurrentBookings />

        {/* Garage Cards Grid */}
        <div
          className="grid gap-8"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          {garages && garages.map((garage, index) => (
            <SimpleGarageCard
              key={garage.id}
              garage={garage}
              delay={0.3 + index * 0.15}
              photoUrl={garageDetails[garage.id]?.photo}
              description={garageDetails[garage.id]?.description}
            />
          ))}
        </div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center mt-16 text-sm text-gray-500"
        >
          <p>Hover over a garage to see details • Click to book a spot</p>
        </motion.div>
      </div>
    </div>
  )
}

export default CampusMap
