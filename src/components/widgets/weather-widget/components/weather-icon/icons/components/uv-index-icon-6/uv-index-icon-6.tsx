import { ReactElement } from 'react'
type UvIndexIcon6Props = {
  className?: string
  dataTestId?: string
}

export function UvIndexIcon6({ className, dataTestId }: UvIndexIcon6Props): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'uv-index-icon6'}>
    	<g>
    		<path d="M42.5,32A10.5,10.5,0,1,1,32,21.5,10.5,10.5,0,0,1,42.5,32ZM32,15.71V9.5m0,45V48.29M43.52,20.48l4.39-4.39M16.09,47.91l4.39-4.39m0-23-4.39-4.39M47.91,47.91l-4.39-4.39M15.71,32H9.5m45,0H48.29" fill="none" stroke="#f59e0b" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="3"/>
    		<animateTransform attributeName="transform" dur="45s" from="0 32 32" repeatCount="indefinite" to="360 32 32" type="rotate"/>
    	</g>
    	<rect x="33.5" y="33.5" width="21" height="21" rx="6" fill="#ff8d00" stroke="#fff" strokeMiterlimit="10" strokeWidth="2"/>
    	<path d="M44.11,43C46,43,47,43.8,47,45.47a2.26,2.26,0,0,1-.8,1.85A3.29,3.29,0,0,1,44,48a3,3,0,0,1-2.23-.76A2.84,2.84,0,0,1,41,45.12V42.88a2.81,2.81,0,0,1,.78-2.12A3,3,0,0,1,44,40a2.73,2.73,0,0,1,2.87,1.73.37.37,0,0,1,0,.35.53.53,0,0,1-.3.21l-.77.29a.42.42,0,0,1-.34,0,.67.67,0,0,1-.22-.31A1.23,1.23,0,0,0,44,41.61a1.11,1.11,0,0,0-1.27,1.25v.23A6.56,6.56,0,0,1,44.11,43ZM44,46.41q1.26,0,1.26-.93a.84.84,0,0,0-.29-.7,1.63,1.63,0,0,0-1-.23,3.7,3.7,0,0,0-1.26.17v.49Q42.74,46.41,44,46.41Z" fill="#fff"/>
    </svg>
  )
}
