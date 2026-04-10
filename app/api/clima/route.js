import { NextResponse } from 'next/server'

// Coordenadas das cidades
const coordenadas = {
  'São Paulo': { lat: -23.5505, lon: -46.6333 },
  'Rio de Janeiro': { lat: -22.9068, lon: -43.1729 },
  'Brasília': { lat: -15.8267, lon: -47.9218 },
  'Belo Horizonte': { lat: -19.9167, lon: -43.9345 },
  'Porto Alegre': { lat: -30.0346, lon: -51.2177 },
  'Curitiba': { lat: -25.429, lon: -49.2671 },
  'Salvador': { lat: -12.9777, lon: -38.5016 },
  'Recife': { lat: -8.0476, lon: -34.877 },
  'Manaus': { lat: -3.119, lon: -60.0217 },
  'Fortaleza': { lat: -3.7172, lon: -38.5433 },
  'Florianópolis': { lat: -27.5945, lon: -48.5477 },
  'Campinas': { lat: -22.9099, lon: -47.0626 },
  'Goiânia': { lat: -16.6869, lon: -49.2648 },
  'Belém': { lat: -1.4558, lon: -48.4902 },
  'Vitória': { lat: -20.3194, lon: -40.3378 },
  'Natal': { lat: -5.7945, lon: -35.211 },
  'João Pessoa': { lat: -7.115, lon: -34.863 },
  'Maceió': { lat: -9.665, lon: -35.735 },
  'Aracaju': { lat: -10.947, lon: -37.073 },
  'Cuiabá': { lat: -15.601, lon: -56.097 },
  'Campo Grande': { lat: -20.469, lon: -54.620 },
  'Teresina': { lat: -5.089, lon: -42.801 },
  'São Luís': { lat: -2.538, lon: -44.282 },
  'Porto Velho': { lat: -8.761, lon: -63.903 },
  'Rio Branco': { lat: -9.974, lon: -67.824 },
  'Boa Vista': { lat: 2.819, lon: -60.673 },
  'Macapá': { lat: 0.034, lon: -51.069 },
  'Palmas': { lat: -10.249, lon: -48.324 }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const cidade = searchParams.get('cidade')
    
    if (!cidade) {
      return NextResponse.json({ error: 'Cidade não informada' }, { status: 400 })
    }

    // Busca a cidade sem case sensitive
    const cidadeFormatada = Object.keys(coordenadas).find(
      c => c.toLowerCase() === cidade.toLowerCase()
    )

    if (!cidadeFormatada) {
      return NextResponse.json({ error: 'Cidade não encontrada' }, { status: 404 })
    }

    const coord = coordenadas[cidadeFormatada]
    
    // Datas para o gráfico
    const hoje = new Date()
    const inicio = new Date(hoje)
    inicio.setDate(hoje.getDate() - 1)
    
    const startDate = inicio.toISOString().split('T')[0]
    const endDate = hoje.toISOString().split('T')[0]
    
    // Busca dados atuais
    const currentRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${coord.lat}&longitude=${coord.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,pressure_msl&timezone=America/Sao_Paulo`
    )
    
    // Busca dados históricos para o gráfico
    const historyRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${coord.lat}&longitude=${coord.lon}&hourly=temperature_2m,relative_humidity_2m&start_date=${startDate}&end_date=${endDate}&timezone=America/Sao_Paulo`
    )
    
    const currentData = await currentRes.json()
    const historyData = await historyRes.json()
    
    // Processa dados históricos (últimas 12 horas)
    const hourlyData = historyData.hourly?.time?.slice(-12).map((time, index) => ({
      hora: new Date(time).getHours() + 'h',
      temperatura: historyData.hourly.temperature_2m?.slice(-12)[index] || 0,
      umidade: historyData.hourly.relative_humidity_2m?.slice(-12)[index] || 0
    })) || []
    
    const weatherData = {
      cidade: cidadeFormatada,
      temperatura: Math.round(currentData.current?.temperature_2m || 25),
      umidade: Math.round(currentData.current?.relative_humidity_2m || 70),
      vento: Math.round(currentData.current?.wind_speed_10m || 10),
      pressao: Math.round(currentData.current?.pressure_msl || 1013),
      historico: hourlyData,
      timestamp: new Date().toISOString()
    }
    
    return NextResponse.json(weatherData)
  } catch (error) {
    console.error('Erro na API:', error)
    return NextResponse.json({ error: 'Erro ao buscar dados: ' + error.message }, { status: 500 })
  }
}