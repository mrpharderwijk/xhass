import { ReactElement } from 'react'
type FogNightIconProps = {
  className?: string
  dataTestId?: string
}

export function FogNightIcon({ className, dataTestId }: FogNightIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'fog-night-icon'}>
    	<defs>
    		<clipPath id="a">
    			<rect y="7.5" width="64" height="32" fill="none"/>
    		</clipPath>
    	</defs>
    	<g>
    		<line x1="17" y1="44" x2="47" y2="44" fill="none" stroke="#d1d5db" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3"/>
    		<animateTransform attributeName="transform" type="translate" values="-4 0; 4 0; -4 0" dur="5s" begin="0s" repeatCount="indefinite"/>
    	</g>
    	<g>
    		<line x1="17" y1="51" x2="47" y2="51" fill="none" stroke="#d1d5db" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3"/>
    		<animateTransform attributeName="transform" type="translate" values="-4 0; 4 0; -4 0" dur="5s" begin="-4s" repeatCount="indefinite"/>
    	</g>
    	<g clipPath="url(#a)">
    		<g>
    			<path d="M46.66,36.2A16.66,16.66,0,0,1,29.88,19.65a16.29,16.29,0,0,1,.55-4.15A16.56,16.56,0,1,0,48.5,36.1C47.89,36.16,47.28,36.2,46.66,36.2Z" fill="none" stroke="#72b9d5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/>
    			<animateTransform attributeName="transform" type="rotate" values="-5 32 32;15 32 32;-5 32 32" dur="10s" repeatCount="indefinite"/>
    		</g>
    	</g>
    </svg>
  )
}
