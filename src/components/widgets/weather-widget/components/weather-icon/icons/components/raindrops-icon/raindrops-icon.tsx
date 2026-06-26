import { ReactElement } from 'react'
type RaindropsIconProps = {
  className?: string
  dataTestId?: string
}

export function RaindropsIcon({ className, dataTestId }: RaindropsIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'raindrops-icon'}>
    	<path d="M38,17c-6.09,9-10,14.62-10,20.09a10,10,0,0,0,20,0C48,31.62,44.09,26,38,17Z" fill="none" stroke="#b8dffb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
    		<animateTransform attributeName="transform" type="scale" values="1 1; 1 .9; 1 1" calcMode="spline" dur="5s" keySplines="0.5 0 0.5 1; 0.5 0 0.5 1" repeatCount="indefinite"/>
    	</path>
    	<path d="M26,17c-6.09,9-10,14.62-10,20.09a10,10,0,0,0,20,0C36,31.62,32.09,26,26,17Z" fill="none" stroke="#b8dffb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
    		<animateTransform attributeName="transform" type="scale" values="1 1; 1 .9; 1 1" calcMode="spline" dur="5s" begin="-3s" keySplines="0.5 0 0.5 1; 0.5 0 0.5 1" repeatCount="indefinite"/>
    	</path>
    </svg>
  )
}
