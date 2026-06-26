import { ReactElement } from 'react'
type MoonWaningGibbousIconProps = {
  className?: string
  dataTestId?: string
}

export function MoonWaningGibbousIcon({ className, dataTestId }: MoonWaningGibbousIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'moon-waning-gibbous-icon'}>
    	<circle cx="32" cy="32" r="17.5" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" strokeDasharray="1.96 5.89"/>
    	<path d="M44.68,40.83A17.84,17.84,0,0,1,32.75,19.11a17.2,17.2,0,0,1,1.73-4A16.78,16.78,0,0,0,15,27,17.83,17.83,0,0,0,27,48.74a16.83,16.83,0,0,0,19.58-7.45A18,18,0,0,1,44.68,40.83Z" fill="none" stroke="#72b9d5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/>
    </svg>
  )
}
