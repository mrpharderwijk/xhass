import { ReactElement } from 'react'
type WindIconProps = {
  className?: string
  dataTestId?: string
}

export function WindIcon({ className, dataTestId }: WindIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'wind-icon'}>
    	<path d="M43.64,20a5,5,0,1,1,3.61,8.46H11.75" fill="none" stroke="#e5e7eb" strokeDasharray="35 22" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3">
    		<animate attributeName="stroke-dashoffset" values="-57; 57" dur="2s" repeatCount="indefinite"/>
    	</path>
    	<path d="M29.14,44a5,5,0,1,0,3.61-8.46h-21" fill="none" stroke="#e5e7eb" strokeDasharray="24 15" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3">
    		<animate attributeName="stroke-dashoffset" values="-39; 39" dur="2s" begin="-1.5s" repeatCount="indefinite"/>
    	</path>
    </svg>
  )
}
