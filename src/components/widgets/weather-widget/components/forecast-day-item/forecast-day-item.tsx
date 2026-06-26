import { JSX } from 'react'

import { TemperatureDisplay } from '@/components/widgets/weather-widget/components/temperature-display/temperature-display'
import { WeatherIcon } from '@/components/widgets/weather-widget/components/weather-icon/weather-icon'
import type { ForecastDay } from '@/hooks/use-fetch-weather/use-fetch-weather'

type ForecastDayItemProps = {
  day: ForecastDay
}

function getDayName(datetime: string): string {
  const date = new Date(datetime)
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
  })
}

export function ForecastDayItem({ day }: ForecastDayItemProps): JSX.Element {
  return (
    <div
      className="flex flex-col items-center gap-2"
      data-testid={day.condition}
    >
      <span className="text-sm font-medium">{getDayName(day.datetime)}</span>
      <WeatherIcon condition={day.condition} size="w-10 h-10" />
      <div className="flex flex-col items-center tabular-nums">
        <TemperatureDisplay temperature={Math.round(day.temperature)} />

        <span className="text-sm text-white/80">
          {Math.round(day.templow)}°
        </span>
      </div>
    </div>
  )
}
