import { ReactElement } from 'react'
type CompassIconProps = {
  className?: string
  dataTestId?: string
}

export function CompassIcon({ className, dataTestId }: CompassIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'compass-icon'}>
    	<circle cx="32" cy="32" r="18" fill="none" stroke="#e5e7eb" strokeLinejoin="round" strokeWidth="3"/>
    	<path d="M36.47,39.46l-4.3-15.09A.17.17,0,0,0,32,24.2a.16.16,0,0,0-.17.17L27.51,39.46a.35.35,0,0,0,.07.29q.06.11.24,0l4-1.5a.47.47,0,0,1,.33,0l4,1.5c.13.07.22.07.28,0A.26.26,0,0,0,36.47,39.46Z" fill="none" stroke="#374151" strokeMiterlimit="10" strokeWidth="2">
    		<animateTransform attributeName="transform" type="rotate" values="-3 32 32;3 32 32;-3 32 32" calcMode="spline" dur="1s" keySplines="0.5 0 0.5 1; 0.5 0 0.5 1" repeatCount="indefinite"/>
    	</path>
    </svg>
  )
}
