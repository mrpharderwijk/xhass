import { ReactElement } from 'react'
type PressureLowAltIconProps = {
  className?: string
  dataTestId?: string
}

export function PressureLowAltIcon({ className, dataTestId }: PressureLowAltIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'pressure-low-alt-icon'}>
    	<path d="M38,14H26A12,12,0,0,0,14,26V38A12,12,0,0,0,26,50H38A12,12,0,0,0,50,38V26A12,12,0,0,0,38,14Zm.5,27h-13V23h4V37.67h9Z" fill="#b8dffb"/>
    </svg>
  )
}
