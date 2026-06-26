import { ReactElement } from 'react'
type ThermometerMercuryIconProps = {
  className?: string
  dataTestId?: string
}

export function ThermometerMercuryIcon({ className, dataTestId }: ThermometerMercuryIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'thermometer-mercury-icon'}>
    	<circle cx="32" cy="42" r="4" fill="#ef4444"/>
    	<path d="M32,28.5v13" fill="none" stroke="#ef4444" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="2"/>
    </svg>
  )
}
