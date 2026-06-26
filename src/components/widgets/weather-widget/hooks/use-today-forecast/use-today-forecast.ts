import { useMemo } from 'react'

import { WeatherData } from '@/components/widgets/weather-widget/hooks/use-weather-data/use-weather-data'
import { ForecastDay } from '@/hooks/use-fetch-weather/use-fetch-weather'

// export type ForecastDay = {
//   datetime: string
//   condition: string
//   temperature: number
//   templow: number
// }

export function useTodayForecast(
  weatherData: WeatherData | null,
): ForecastDay | null {
  return useMemo(() => {
    if (!weatherData?.forecast.length) {
      return null
    }
    return weatherData.forecast?.[0]
  }, [weatherData])
}
