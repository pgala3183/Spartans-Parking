import { useState } from 'react'
import FloorView from './FloorView'

const SlotGrid = ({ slots, selectedSlotId, onSlotSelect, durationHours }) => {
  const [selectedSection, setSelectedSection] = useState(
    Object.keys(slots)[0] || null
  )

  if (!slots || Object.keys(slots).length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No slots available
      </div>
    )
  }

  const sections = Object.keys(slots)

  return (
    <div>
      {/* Section/Floor Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {sections.map((section) => (
          <button
            key={section}
            onClick={() => setSelectedSection(section)}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              selectedSection === section
                ? 'bg-indigo-600 text-white shadow-lg scale-105'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {section}
          </button>
        ))}
      </div>

      {/* Floor View with Parking Lot Layout */}
      {selectedSection && (
        <FloorView
          slots={slots[selectedSection]}
          selectedSlotId={selectedSlotId}
          onSlotSelect={onSlotSelect}
          durationHours={durationHours}
          floorName={selectedSection}
        />
      )}
    </div>
  )
}

export default SlotGrid
