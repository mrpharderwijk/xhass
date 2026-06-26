import { ReactElement } from 'react'

import { ClearDayIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/clear-day-icon/clear-day-icon'
import { ClearNightIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/clear-night-icon/clear-night-icon'
import { CloudyIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/cloudy-icon/cloudy-icon'
import { FogDayIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/fog-day-icon/fog-day-icon'
import { FogNightIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/fog-night-icon/fog-night-icon'
import { PartlyCloudyDayIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/partly-cloudy-day-icon/partly-cloudy-day-icon'
import { PartlyCloudyDayRainIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/partly-cloudy-day-rain-icon/partly-cloudy-day-rain-icon'
import { PartlyCloudyDaySnowIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/partly-cloudy-day-snow-icon/partly-cloudy-day-snow-icon'
import { PartlyCloudyNightIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/partly-cloudy-night-icon/partly-cloudy-night-icon'
import { PartlyCloudyNightRainIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/partly-cloudy-night-rain-icon/partly-cloudy-night-rain-icon'
import { PartlyCloudyNightSnowIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/partly-cloudy-night-snow-icon/partly-cloudy-night-snow-icon'
import { RainIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/rain-icon/rain-icon'
import { SnowIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/snow-icon/snow-icon'
import { ThunderstormsDayIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/thunderstorms-day-icon/thunderstorms-day-icon'
import { ThunderstormsNightIcon } from '@/components/widgets/weather-widget/components/weather-icon/icons/components/thunderstorms-night-icon/thunderstorms-night-icon'
import { BuienradarConditionEnum } from '@/hooks/use-fetch-weather/use-fetch-weather'

type WeatherIconMapEntry = {
  patterns: string[]
  DayIcon: (props: { className?: string }) => ReactElement
  NightIcon: (props: { className?: string }) => ReactElement
}

const WEATHER_ICON_MAP: WeatherIconMapEntry[] = [
  {
    patterns: [
      'lightning',
      'thunder',
      BuienradarConditionEnum.LIGHTNING,
      'partlycloudy-lightning',
    ],
    DayIcon: ThunderstormsDayIcon,
    NightIcon: ThunderstormsNightIcon,
  },
  {
    patterns: ['partlycloudy-light-snow', 'partlycloudy-snow'],
    DayIcon: PartlyCloudyDaySnowIcon,
    NightIcon: PartlyCloudyNightSnowIcon,
  },
  {
    patterns: [
      'snowy',
      'snow',
      BuienradarConditionEnum.SNOWY,
      'snowy-rainy',
      'light-snow',
    ],
    DayIcon: SnowIcon,
    NightIcon: SnowIcon,
  },
  {
    patterns: ['partlycloudy-light-rain', 'partlycloudy-rain'],
    DayIcon: PartlyCloudyDayRainIcon,
    NightIcon: PartlyCloudyNightRainIcon,
  },
  {
    patterns: [
      'rainy',
      'rain',
      'shower',
      BuienradarConditionEnum.RAINY,
      'pouring',
      'light-rain',
    ],
    DayIcon: RainIcon,
    NightIcon: RainIcon,
  },
  {
    patterns: ['fog', 'foggy', BuienradarConditionEnum.FOG, 'partlycloudy-fog'],
    DayIcon: FogDayIcon,
    NightIcon: FogNightIcon,
  },
  {
    patterns: ['partlycloudy'],
    DayIcon: PartlyCloudyDayIcon,
    NightIcon: PartlyCloudyNightIcon,
  },
  {
    patterns: ['cloudy', 'cloud', BuienradarConditionEnum.CLOUDY],
    DayIcon: CloudyIcon,
    NightIcon: CloudyIcon,
  },
  {
    patterns: ['clear', 'sunny', BuienradarConditionEnum.CLEAR],
    DayIcon: ClearDayIcon,
    NightIcon: ClearNightIcon,
  },
]

function getWeatherIcon(
  condition?: string,
  isNight?: boolean,
): (props: { className?: string }) => ReactElement {
  if (!condition) {
    return isNight ? ClearNightIcon : ClearDayIcon
  }

  const normalizedCondition = condition.toLowerCase()

  for (const entry of WEATHER_ICON_MAP) {
    if (
      entry.patterns.length > 0 &&
      entry.patterns.some((pattern) => normalizedCondition.includes(pattern))
    ) {
      return isNight ? entry.NightIcon : entry.DayIcon
    }
  }

  return isNight ? ClearNightIcon : ClearDayIcon
}

type WeatherIconProps = {
  condition: string
  size?: string
  isNight?: boolean
}

export function WeatherIcon({
  condition,
  size = 'w-12 h-12',
  isNight,
}: WeatherIconProps): ReactElement {
  const IconComponent = getWeatherIcon(condition, isNight)

  return (
    <div className={size}>
      <IconComponent className="w-full h-full" />
    </div>
  )
}
