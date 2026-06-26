import { ReactElement } from 'react'
type PressureHighAltIconProps = {
  className?: string
  dataTestId?: string
}

export function PressureHighAltIcon({ className, dataTestId }: PressureHighAltIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'pressure-high-alt-icon'}>
    	<path d="M38,14H26A12,12,0,0,0,14,26V38A12,12,0,0,0,26,50H38A12,12,0,0,0,50,38V26A12,12,0,0,0,38,14Zm2,27H35.83V33.24H28.17V41H24V23h4.17v6.91h7.66V23H40Z" fill="#ef4444"/>
    </svg>
  )
}
