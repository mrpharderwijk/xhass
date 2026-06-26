import { ReactElement } from 'react'
type ThermometerGlassIconProps = {
  className?: string
  dataTestId?: string
}

export function ThermometerGlassIcon({ className, dataTestId }: ThermometerGlassIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'thermometer-glass-icon'}>
    	<path d="M39,41.9a7,7,0,1,1-14,0,7.12,7.12,0,0,1,3-5.83v-17a4,4,0,1,1,8,0v17A7.12,7.12,0,0,1,39,41.9ZM32.5,25h3m-3-4h3m-3,8h3" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
    </svg>
  )
}
