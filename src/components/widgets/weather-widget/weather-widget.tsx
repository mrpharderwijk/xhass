'use client'

import { ReactElement } from 'react'

import { CurrentWeather } from '@/components/widgets/weather-widget/components/current-weather/current-weather'
import { Forecast } from '@/components/widgets/weather-widget/components/forecast/forecast'
import { useTodayForecast } from '@/components/widgets/weather-widget/hooks/use-today-forecast/use-today-forecast'
import { WidgetTile } from '@/components/widgets/widget-tile'
import { useFetchWeather } from '@/hooks/use-fetch-weather/use-fetch-weather'
import { cn } from '@/utils/cn'
import { isNight } from '@/utils/is-night'

export function WeatherWidget(): ReactElement | null {
  const weatherData = useFetchWeather()
  const todayForecast = useTodayForecast(weatherData)
  const weatherWidgetClassNames = cn({
    'bg-linear-to-b from-sky-700 from-50% to-sky-600 to-100%': !isNight,
    'bg-linear-to-b from-gray-900 from-50% to-gray-800 to-100%': isNight,
  })

  if (!weatherData) {
    return null
  }

  return (
    <WidgetTile size="medium" className={weatherWidgetClassNames} fullHeight>
      <>
        <CurrentWeather
          weatherData={weatherData}
          todayHigh={todayForecast?.temperature}
          todayLow={todayForecast?.templow}
        />
        <Forecast forecast={weatherData.forecast} />
      </>
    </WidgetTile>
  )
}
