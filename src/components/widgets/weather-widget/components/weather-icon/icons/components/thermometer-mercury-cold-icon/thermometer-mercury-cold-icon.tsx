import { ReactElement } from 'react'
type ThermometerMercuryColdIconProps = {
  className?: string
  dataTestId?: string
}

export function ThermometerMercuryColdIcon({ className, dataTestId }: ThermometerMercuryColdIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'thermometer-mercury-cold-icon'}>
    	<circle cx="32" cy="42" r="4" fill="#b8dffb"/>
    	<path d="M32,28.5v13" fill="none" stroke="#b8dffb" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="2"/>
    </svg>
  )
}
