import { ReactElement } from 'react'
type SnowflakeIconProps = {
  className?: string
  dataTestId?: string
}

export function SnowflakeIcon({ className, dataTestId }: SnowflakeIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'snowflake-icon'}>
    	<g>
    		<circle cx="32" cy="32" r="9" fill="none" stroke="#72b8d4" strokeMiterlimit="10" strokeWidth="3"/>
    		<path d="M47.59,41l-7.8-4.5m-15.58-9L16.41,23M32,14v9m0,27V41m-7.79-4.5L16.41,41M47.59,23l-7.8,4.5" fill="none" stroke="#72b8d4" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3"/>
    		<animateTransform attributeName="transform" type="rotate" values="0 32 32; 360 32 32" dur="18s" repeatCount="indefinite"/>
    	</g>
    </svg>
  )
}
