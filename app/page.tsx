'use client'

import { useState, useEffect } from 'react'
import WeatherCard from './components/WeatherCard'
import WeatherChart from './components/WeatherChart'
import SearchBar from './components/SearchBar'

export default function Home() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)
  
  const fetchWeather = async (cidade) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/clima?cidade=${encodeURIComponent(cidade)}`)
      const data = await response.json()
      
      if (!response.ok) {
      throw new Error(data.error || 'Erro ao buscar dados')
      }
      
      setWeatherData(data)
      setLastUpdate(new Date())
    } catch (err) {
      setError(err.message)
      console.error('Erro:', err)
    } finally {
      setLoading(false)
    }
  }
  
  // Carrega dados iniciais
  useEffect(() => {
    fetchWeather('São Paulo')
  }, [])
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            🌤️ Dashboard Meteorológico
          </h1>
          <p className="text-gray-600 mt-2">
            Dados reais das estações meteorológicas do Brasil
          </p>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <SearchBar onSearch={fetchWeather} loading={loading} />
        </div>
        
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-xl">
            <p className="font-medium">⚠️ Erro: {error}</p>
            <p className="text-sm mt-1">Tente novamente ou escolha outra cidade.</p>
          </div>
        )}
        
        {/* Loading State */}
        {loading && !weatherData && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="ml-3 text-gray-600">Buscando dados meteorológicos...</p>
          </div>
        )}
        
        {/* Weather Content */}
        {weatherData && (
          <div className="space-y-8">
            <WeatherCard weatherData={weatherData} />
            
            {weatherData.historico && weatherData.historico.length > 0 && (
              <WeatherChart data={weatherData.historico} />
            )}
          </div>
        )}
        
        {/* Info Footer */}
        <footer className="mt-12 pt-6 border-t text-center text-sm text-gray-500">
          <p>📊 Dados fornecidos por Open-Meteo | Atualizado em tempo real</p>
          <p className="mt-1">
            Desafio Dev Challenge - Dashboard Meteorológico com Next.js
          </p>
        </footer>
      </main>
    </div>
  )
}