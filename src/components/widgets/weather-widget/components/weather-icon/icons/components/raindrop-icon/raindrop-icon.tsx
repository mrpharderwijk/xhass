import { ReactElement } from 'react'
type RaindropIconProps = {
  className?: string
  dataTestId?: string
}

export function RaindropIcon({ className, dataTestId }: RaindropIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'raindrop-icon'}>
    	<path d="M32,17c-6.09,9-10,14.62-10,20.09a10,10,0,0,0,20,0C42,31.62,38.09,26,32,17Z" fill="none" stroke="#b8dffb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
    		<animateTransform attributeName="transform" type="scale" values="1 1; 1 .9; 1 1" calcMode="spline" dur="5s" keySplines="0.5 0 0.5 1; 0.5 0 0.5 1" repeatCount="indefinite"/>
    	</path>
    </svg>
  )
}
