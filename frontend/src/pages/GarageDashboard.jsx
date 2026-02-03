import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useGarage } from '../hooks/useGarages'
import AvailabilityCard from '../components/AvailabilityCard'
import CapacityRing from '../components/CapacityRing'
import StatusBadge from '../components/StatusBadge'
import BusyHoursChart from '../components/BusyHoursChart'

const GarageDashboard = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: garage, isLoading, error } = useGarage(id)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading garage data...</p>
        </div>
      </div>
    )
  }

  if (error || !garage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error loading garage: {error?.message || 'Garage not found'}</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Back to Map
          </button>
        </div>
      </div>
    )
  }

  const available = garage.capacity - garage.occupied
  const lastUpdated = new Date(garage.updated_at)
  const timeAgo = Math.floor((Date.now() - lastUpdated.getTime()) / 60000)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Link
            to="/"
            className="inline-flex items-center text-indigo-600 hover:text-indigo-700 mb-4"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Map
          </Link>
          <h1 className="text-4xl font-bold text-gray-800">{garage.name}</h1>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Availability Hero Card */}
          <div className="lg:col-span-2">
            <AvailabilityCard available={available} capacity={garage.capacity} />
          </div>

          {/* Capacity Ring */}
          <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Capacity</h3>
            <CapacityRing occupied={garage.occupied} capacity={garage.capacity} />
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-indigo-600">{garage.occupied}</span> occupied
              </p>
            </div>
          </div>
        </div>

        {/* Status and Info Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Status Card */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Status</h3>
            <div className="flex items-center gap-4">
              <StatusBadge status={garage.status} />
              <div className="text-sm text-gray-600">
                Last updated {timeAgo < 1 ? 'just now' : `${timeAgo} minute${timeAgo > 1 ? 's' : ''} ago`}
              </div>
            </div>
          </div>

          {/* Book Parking Button */}
          <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-center">
            {garage.status === 'OPEN' && available > 0 ? (
              <Link
                to={`/garage/${id}/book`}
                className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors text-center"
              >
                Book Parking
              </Link>
            ) : (
              <button
                disabled
                className="w-full px-6 py-3 bg-gray-300 text-gray-500 rounded-lg font-semibold cursor-not-allowed"
              >
                {garage.status === 'FULL' ? 'Garage Full' : 'Garage Closed'}
              </button>
            )}
          </div>
        </div>

        {/* Busy Hours Chart */}
        <div className="mb-6">
          <BusyHoursChart />
        </div>
      </div>
    </div>
  )
}

export default GarageDashboard
