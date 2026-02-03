import React, { useState } from 'react'
import SlotCard from './SlotCard'
import SlotTooltip from './SlotTooltip'

const FloorView = ({ slots, selectedSlotId, onSlotSelect, durationHours, floorName }) => {
  const [hoveredSlotId, setHoveredSlotId] = useState(null)

  if (!slots || slots.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No slots available on this floor
      </div>
    )
  }

  // Organize slots into rows for the parking lot layout
  // Group slots by row (A, B, C, etc.)
  const slotsByRow = {}
  slots.forEach((slot) => {
    if (!slotsByRow[slot.row]) {
      slotsByRow[slot.row] = []
    }
    slotsByRow[slot.row].push(slot)
  })

  // Sort rows and columns
  const sortedRows = Object.keys(slotsByRow).sort()
  sortedRows.forEach((row) => {
    slotsByRow[row].sort((a, b) => a.column - b.column)
  })

  return (
    <div className="w-full">
      <div className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">{floorName}</h3>

        {/* Parking Lot Visualization with Angled Spots */}
        <div className="space-y-4">
          {sortedRows.map((row, rowIndex) => {
            const rowSlots = slotsByRow[row]
            const isLeftAngled = rowIndex % 4 < 2 // Alternate angle direction

            return (
              <div key={row} className="relative">
                {/* Row Container */}
                <div className="flex items-center gap-2 mb-3">
                  {/* Row Label */}
                  <div className="w-12 text-center">
                    <span className="text-sm font-bold text-gray-700">{row}</span>
                  </div>

                  {/* Parking Spots Row */}
                  <div className="flex-1 flex gap-1 items-center justify-start flex-wrap">
                    {rowSlots.map((slot, slotIndex) => {
                      const hoveredSlot = hoveredSlotId === slot.id ? slot : null
                      return (
                        <div
                          key={slot.id}
                          className="relative"
                          style={{
                            width: '55px',
                            marginLeft: slotIndex === 0 ? '10px' : '0',
                            marginRight: slotIndex === rowSlots.length - 1 ? '10px' : '0'
                          }}
                          onMouseEnter={() => setHoveredSlotId(slot.id)}
                          onMouseLeave={() => setHoveredSlotId(null)}
                        >
                          {/* Rotated slot container */}
                          <div
                            className={`transform transition-all ${isLeftAngled ? 'rotate-[-45deg]' : 'rotate-[45deg]'
                              }`}
                          >
                            <SlotCard
                              slot={slot}
                              isSelected={selectedSlotId === slot.id}
                              onSelect={() => !slot.is_booked && onSlotSelect(slot.id)}
                              durationHours={durationHours}
                            />
                          </div>
                          {/* Tooltip - positioned outside rotated container, always straight */}
                          {hoveredSlot && (
                            <div
                              className="absolute bottom-full left-1/2 mb-2 z-50 pointer-events-none"
                              style={{
                                transform: 'translateX(-50%)',
                                transformOrigin: 'center bottom'
                              }}
                            >
                              <SlotTooltip
                                slot={hoveredSlot}
                                durationHours={durationHours}
                                position="top"
                              />
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Lane between sections (every 2 rows) */}
                {rowIndex < sortedRows.length - 1 && (rowIndex + 1) % 2 === 0 && (
                  <div className="h-4 bg-yellow-300 mb-4 mx-14 rounded flex items-center justify-center border-2 border-dashed border-yellow-500">
                    <span className="text-xs font-semibold text-gray-700">Driving Lane</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-gray-300">
          <div className="flex flex-wrap gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-white border-2 border-gray-400 rounded"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-300 border-2 border-gray-400 rounded"></div>
              <span>Booked</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-indigo-200 border-2 border-indigo-600 rounded"></div>
              <span>Selected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FloorView
