import { ReactElement } from 'react'
type SmokeParticlesIconProps = {
  className?: string
  dataTestId?: string
}

export function SmokeParticlesIcon({ className, dataTestId }: SmokeParticlesIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'smoke-particles-icon'}>
    	<circle cx="31.75" cy="42" r="3" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
    		<animateTransform attributeName="transform" type="translate" values="0 0; 0 -17;" dur="3s" repeatCount="indefinite"/>
    		<animate attributeName="opacity" values="0; 1; 1; 1; 0" dur="3s" repeatCount="indefinite"/>
    		<animate attributeName="r" values="3; 4.5; 6" dur="3s" repeatCount="indefinite"/>
    		<animate attributeName="stroke" values="#9ca3af; #d1d5db; #e5e7eb" dur="3s" repeatCount="indefinite"/>
    	</circle>
    	<circle cx="25.75" cy="42" r="4.5" fill="none" stroke="#d1d5db" strokeMiterlimit="10" strokeWidth="2">
    		<animateTransform attributeName="transform" type="translate" values="0 0; 0 -17;" dur="3s" begin="-1s" repeatCount="indefinite"/>
    		<animate attributeName="opacity" values="0; 1; 1; 1; 0" dur="3s" begin="-1s" repeatCount="indefinite"/>
    		<animate attributeName="r" values="3; 4.5; 6" dur="3s" begin="-1s" repeatCount="indefinite"/>
    		<animate attributeName="cx" values="31.75; 25.75" dur="3s" begin="-1s" repeatCount="indefinite"/>
    		<animate attributeName="stroke" values="#9ca3af; #d1d5db; #e5e7eb" dur="3s" begin="-1s" repeatCount="indefinite"/>
    	</circle>
    	<circle cx="36.75" cy="42" r="6" fill="none" stroke="#9ca3af" strokeMiterlimit="10" strokeWidth="2">
    		<animateTransform attributeName="transform" type="translate" values="0 0; 0 -17;" dur="3s" begin="-2s" repeatCount="indefinite"/>
    		<animate attributeName="opacity" values="0; 1; 1; 1; 0" dur="3s" begin="-2s" repeatCount="indefinite"/>
    		<animate attributeName="r" values="3; 4.5; 6" dur="3s" begin="-2s" repeatCount="indefinite"/>
    		<animate attributeName="cx" values="31.75; 36.75" dur="3s" begin="-2s" repeatCount="indefinite"/>
    		<animate attributeName="stroke" values="#9ca3af; #d1d5db; #e5e7eb" dur="3s" begin="-2s" repeatCount="indefinite"/>
    	</circle>
    </svg>
  )
}
