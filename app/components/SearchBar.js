'use client'

import { useState } from 'react'
import { Search, MapPin } from 'lucide-react'

const cidades = [
  'São Paulo', 'Rio de Janeiro', 'Brasília', 'Belo Horizonte',
  'Porto Alegre', 'Curitiba', 'Salvador', 'Recife', 'Manaus', 'Fortaleza', 'Florianópolis',
  'Campinas', 'Goiânia', 'Belém', 'Vitória', 'Natal', 'João Pessoa', 'Maceió',
  'Aracaju', 'Cuiabá', 'Campo Grande', 'Teresina', 'São Luís', 'Porto Velho',
  'Rio Branco', 'Boa Vista', 'Macapá', 'Palmas'
]

export default function SearchBar({ onSearch, loading }) {
  const [cidade, setCidade] = useState('São Paulo')
  const [isOpen, setIsOpen] = useState(false)
  
  const handleSubmit = (e) => {
    e.preventDefault()
    if (cidade && !loading) {
      onSearch(cidade)
      setIsOpen(false)
    }
  }
  
  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            placeholder="Digite o nome da cidade..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            list="cidades"
            disabled={loading}
          />
          <datalist id="cidades">
            {cidades.map(c => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Search className="w-5 h-5" />
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>
      
      {/* Sugestões rápidas */}
      <div className="mt-4 flex flex-wrap gap-2">
        {cidades.slice(0, 10).map(c => (
          <button
            key={c}
            onClick={() => !loading && onSearch(c)}
            disabled={loading}
            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition-colors disabled:opacity-50"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
