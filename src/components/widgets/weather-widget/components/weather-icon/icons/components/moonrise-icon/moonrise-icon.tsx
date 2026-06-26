import { ReactElement } from 'react'
type MoonriseIconProps = {
  className?: string
  dataTestId?: string
}

export function MoonriseIcon({ className, dataTestId }: MoonriseIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'moonrise-icon'}>
    	<defs>
    		<clipPath id="a">
    			<rect y="7.5" width="64" height="32" fill="none"/>
    		</clipPath>
    	</defs>
    	<g clipPath="url(#a)">
    		<g>
    			<path d="M46.66,36.2A16.66,16.66,0,0,1,29.88,19.65a16.29,16.29,0,0,1,.55-4.15A16.56,16.56,0,1,0,48.5,36.1C47.89,36.16,47.28,36.2,46.66,36.2Z" fill="none" stroke="#72b9d5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/>
    			<animateTransform attributeName="transform" type="rotate" values="-5 32 32;15 32 32;-5 32 32" dur="10s" repeatCount="indefinite"/>
    		</g>
    	</g>
    	<polyline points="16 42.5 27 42.5 32 38 37 42.5 48 42.5" fill="none" stroke="#374151" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
    </svg>
  )
}
