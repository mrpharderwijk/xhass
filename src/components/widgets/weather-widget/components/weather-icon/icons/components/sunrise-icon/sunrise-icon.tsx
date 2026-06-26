import { ReactElement } from 'react'
type SunriseIconProps = {
  className?: string
  dataTestId?: string
}

export function SunriseIcon({ className, dataTestId }: SunriseIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'sunrise-icon'}>
    	<defs>
    		<clipPath id="a">
    			<rect y="7.5" width="64" height="32" fill="none"/>
    		</clipPath>
    	</defs>
    	<g clipPath="url(#a)">
    		<g>
    			<path d="M42.5,39A10.5,10.5,0,1,1,32,28.5,10.5,10.5,0,0,1,42.5,39ZM32,22.71V16.5m0,45V55.29M43.52,27.48l4.39-4.39M16.09,54.91l4.39-4.39m0-23-4.39-4.39M47.91,54.91l-4.39-4.39M15.71,39H9.5m45,0H48.29" fill="none" stroke="#f59e0b" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3"/>
    			<animateTransform attributeName="transform" type="rotate" from="0 32 39" to="360 32 39" dur="45s" repeatCount="indefinite"/>
    		</g>
    	</g>
    	<polyline points="16 42.5 27 42.5 32 38 37 42.5 48 42.5" fill="none" stroke="#374151" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
    </svg>
  )
}
