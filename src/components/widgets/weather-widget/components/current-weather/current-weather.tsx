import { ReactElement } from 'react'

import { TemperatureDisplay } from '@/components/widgets/weather-widget/components/temperature-display/temperature-display'
import { TemperatureRange } from '@/components/widgets/weather-widget/components/temperature-range/temperature-range'
import { WeatherIcon } from '@/components/widgets/weather-widget/components/weather-icon/weather-icon'
import { formatCondition } from '@/components/widgets/weather-widget/utils/format-condition.util'
import { WeatherData } from '@/hooks/use-fetch-weather/use-fetch-weather'
import { isNight } from '@/utils/is-night'

type CurrentWeatherProps = {
  weatherData: WeatherData
  todayHigh: number | undefined
  todayLow: number | undefined
}

export function CurrentWeather({
  weatherData,
  todayHigh,
  todayLow,
}: CurrentWeatherProps): ReactElement {
  return (
    <div className="mb-6 flex items-start justify-between">
      <div>
        <h2
          className="text-2xl font-bold mb-2"
          data-testid={weatherData?.condition}
        >
          {formatCondition(weatherData?.condition)}
        </h2>
        <TemperatureRange high={todayHigh} low={todayLow} />
      </div>
      <div className="flex items-center gap-3">
        <WeatherIcon
          condition={weatherData.condition}
          size="w-16 h-16"
          isNight={isNight}
        />
        <TemperatureDisplay
          temperature={weatherData.temperature}
          size="large"
        />
      </div>
    </div>
  )
}
