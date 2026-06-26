import { ReactElement } from 'react'
type MoonWaxingGibbousIconProps = {
  className?: string
  dataTestId?: string
}

export function MoonWaxingGibbousIcon({ className, dataTestId }: MoonWaxingGibbousIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'moon-waxing-gibbous-icon'}>
    	<circle cx="32" cy="32" r="17.5" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" strokeDasharray="1.96 5.89"/>
    	<path d="M49,27a16.78,16.78,0,0,0-19.45-11.9,17.2,17.2,0,0,1,1.73,4A17.76,17.76,0,0,1,17.46,41.29,16.83,16.83,0,0,0,37,48.74,17.83,17.83,0,0,0,49,27Z" fill="none" stroke="#72b9d5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/>
    </svg>
  )
}
