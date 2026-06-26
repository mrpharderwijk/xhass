import { ReactElement } from 'react'
type ClearDayIconProps = {
  className?: string
  dataTestId?: string
}

export function ClearDayIcon({ className, dataTestId }: ClearDayIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'clear-day-icon'}>
    	<g>
    		<path d="M42.5,32A10.5,10.5,0,1,1,32,21.5,10.5,10.5,0,0,1,42.5,32ZM32,15.71V9.5m0,45V48.29M43.52,20.48l4.39-4.39M16.09,47.91l4.39-4.39m0-23-4.39-4.39M47.91,47.91l-4.39-4.39M15.71,32H9.5m45,0H48.29" fill="none" stroke="#f59e0b" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3"/>
    		<animateTransform attributeName="transform" dur="45s" from="0 32 32" repeatCount="indefinite" to="360 32 32" type="rotate"/>
    	</g>
    </svg>
  )
}
