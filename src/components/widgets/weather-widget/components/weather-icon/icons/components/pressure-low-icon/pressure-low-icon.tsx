import { ReactElement } from 'react'
type PressureLowIconProps = {
  className?: string
  dataTestId?: string
}

export function PressureLowIcon({ className, dataTestId }: PressureLowIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'pressure-low-icon'}>
    	<polyline points="32 20 32 44 26.21 37.11 32 44 37.78 37.11" fill="none" stroke="#b8dffb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
    		<animateTransform attributeName="transform" type="translate" values="0 0; 0 0; 0 9; 0 9" dur="1.5s" keyTimes="0.0; 0.5; 0.9; 1.0" begin="0s" repeatCount="indefinite"/>
    		<animate attributeName="opacity" values="0; 1; 1; 0; 0" dur="1.5s" keyTimes="0.0; 0.3; 0.8; 0.9; 1.0" repeatCount="indefinite"/>
    	</polyline>
    </svg>
  )
}
