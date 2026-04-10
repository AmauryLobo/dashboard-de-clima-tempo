'use client'

import { Droplet, Wind, Gauge, Thermometer } from 'lucide-react'

export default function WeatherCard({ weatherData }) {
  if (!weatherData) return null
  
  const getTemperatureColor = (temp) => {
    if (temp < 15) return 'from-blue-500 to-blue-300'
    if (temp < 25) return 'from-green-500 to-green-300'
    if (temp < 35) return 'from-orange-500 to-orange-300'
    return 'from-red-500 to-red-300'
  }
  
  const getTemperatureIcon = (temp) => {
    if (temp < 15) return '❄️'
    if (temp < 25) return '🌤️'
    if (temp < 35) return '🔥'
    return '🌋'
  }
  
  const tempColor = getTemperatureColor(weatherData.temperatura)
  const tempIcon = getTemperatureIcon(weatherData.temperatura)
  
  return (
    <div className={`bg-gradient-to-br ${tempColor} rounded-2xl shadow-xl p-6 text-white transition-all duration-300 hover:scale-105`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold">{weatherData.cidade}</h2>
          <p className="text-sm opacity-90">
            {new Date(weatherData.timestamp).toLocaleString('pt-BR')}
          </p>
        </div>
        <span className="text-5xl">{tempIcon}</span>
      </div>
      
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Thermometer className="w-8 h-8" />
          <span className="text-5xl font-bold">{Math.round(weatherData.temperatura)}°C</span>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
          <Droplet className="w-5 h-5 mx-auto mb-1" />
          <p className="text-sm font-medium">Umidade</p>
          <p className="text-xl font-bold">{weatherData.umidade}%</p>
        </div>
        
        <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
          <Wind className="w-5 h-5 mx-auto mb-1" />
          <p className="text-sm font-medium">Vento</p>
          <p className="text-xl font-bold">{weatherData.vento} km/h</p>
        </div>
        
        <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
          <Gauge className="w-5 h-5 mx-auto mb-1" />
          <p className="text-sm font-medium">Pressão</p>
          <p className="text-xl font-bold">{weatherData.pressao} hPa</p>
        </div>
      </div>
    </div>
  )
}