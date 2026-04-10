'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

export default function WeatherChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <h3 className="text-xl font-bold mb-4 text-gray-700">Histórico de Temperatura</h3>
        <p className="text-gray-500 text-center py-8">Carregando dados...</p>
      </div>
    )
  }
  
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h3 className="text-xl font-bold mb-4 text-gray-700">Histórico de Temperatura</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="hora" />
          <YAxis unit="°C" />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="temperatura" 
            stroke="#3B82F6" 
            strokeWidth={2}
            dot={{ fill: '#3B82F6', r: 4 }}
            name="Temperatura"
            unit="°C"
          />
          <Line 
            type="monotone" 
            dataKey="umidade" 
            stroke="#10B981" 
            strokeWidth={2}
            dot={{ fill: '#10B981', r: 4 }}
            name="Umidade"
            unit="%"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}