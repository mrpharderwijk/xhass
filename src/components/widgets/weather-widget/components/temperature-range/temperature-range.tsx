import { JSX } from 'react'

type TemperatureRangeProps = {
  high: number | undefined
  low: number | undefined
}

export function TemperatureRange({
  high,
  low,
}: TemperatureRangeProps): JSX.Element | null {
  if (high === undefined || low === undefined) {
    return null
  }

  return (
    <div className="flex items-center gap-2 text-lg">
      <span className="flex items-center">
        <span className="mr-1">▲</span>
        {Math.round(high)}°
      </span>
      <span className="flex items-center">
        <span className="mr-1">▼</span>
        {Math.round(low)}°
      </span>
    </div>
  )
}
