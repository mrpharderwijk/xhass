import { JSX } from 'react'

import { ForecastDayItem } from '@/components/widgets/weather-widget/components/forecast-day-item/forecast-day-item'
import type { ForecastDay } from '@/hooks/use-fetch-weather/use-fetch-weather'

type ForecastProps = {
  forecast: ForecastDay[]
}

export function Forecast({ forecast }: ForecastProps): JSX.Element | null {
  if (!forecast?.length) {
    return null
  }

  return (
    <div className="grid grid-cols-5 gap-4">
      {forecast.map((day, index) => (
        <ForecastDayItem key={index} day={day} />
      ))}
    </div>
  )
}
