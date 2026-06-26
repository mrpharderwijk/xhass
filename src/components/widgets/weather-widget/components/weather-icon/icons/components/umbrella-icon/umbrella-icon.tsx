import { ReactElement } from 'react'
type UmbrellaIconProps = {
  className?: string
  dataTestId?: string
}

export function UmbrellaIcon({ className, dataTestId }: UmbrellaIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'umbrella-icon'}>
    	<path d="M32,32.69v12.5c0,2.12-1.9,2.12-3,2.12a3,3,0,0,1-3-2.12M32,16.5v1" fill="none" stroke="#d1d5db" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/>
    	<path d="M45.5,33.12c0-8.28-6-15-13.5-15s-13.5,6.72-13.5,15l1.43-.91a6,6,0,0,1,6.58.08l1.24.83.77-.54a6,6,0,0,1,7,0l.77.54,1.24-.83a6,6,0,0,1,6.58-.08Z" fill="none" stroke="#ef4444" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
    		<animateTransform attributeName="transform" type="translate" values="0 0; 0 0.5; 0 0" dur="2s" repeatCount="indefinite"/>
    	</path>
    </svg>
  )
}
