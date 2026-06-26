import { ReactElement } from 'react'
type MistIconProps = {
  className?: string
  dataTestId?: string
}

export function MistIcon({ className, dataTestId }: MistIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'mist-icon'}>
    	<g>
    		<line x1="17" y1="32" x2="47" y2="32" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3"/>
    		<animateTransform attributeName="transform" type="translate" values="-4 0; 4 0; -4 0" dur="5s" begin="0s" repeatCount="indefinite"/>
    	</g>
    	<g>
    		<line x1="17" y1="39" x2="47" y2="39" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3"/>
    		<animateTransform attributeName="transform" type="translate" values="-3 0; 3 0; -3 0" dur="5s" begin="-2s" repeatCount="indefinite"/>
    	</g>
    	<g>
    		<line x1="17" y1="25" x2="47" y2="25" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3"/>
    		<animateTransform attributeName="transform" type="translate" values="-4 0; 4 0; -4 0" dur="5s" begin="-4s" repeatCount="indefinite"/>
    	</g>
    </svg>
  )
}
