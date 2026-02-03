import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const BusyHoursChart = () => {
  // Mock data for busy hours
  const data = [
    { hour: '6AM', occupancy: 20 },
    { hour: '8AM', occupancy: 45 },
    { hour: '10AM', occupancy: 70 },
    { hour: '12PM', occupancy: 85 },
    { hour: '2PM', occupancy: 75 },
    { hour: '4PM', occupancy: 60 },
    { hour: '6PM', occupancy: 40 },
    { hour: '8PM', occupancy: 25 },
  ]

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Busy Hours</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="hour" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Bar dataKey="occupancy" fill="#6366f1" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default BusyHoursChart
