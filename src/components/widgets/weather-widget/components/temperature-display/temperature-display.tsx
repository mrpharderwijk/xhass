import { JSX } from 'react'

type TemperatureDisplayProps = {
  temperature: number | null
  size?: 'small' | 'large'
}

export function TemperatureDisplay({
  temperature,
  size = 'small',
}: TemperatureDisplayProps): JSX.Element | null {
  if (temperature === null) {
    return null
  }

  const sizeClasses =
    size === 'large' ? 'text-5xl font-bold' : 'text-base font-medium'

  return <span className={sizeClasses}>{temperature}°</span>
}
