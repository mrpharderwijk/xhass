import { ReactElement } from 'react'
type MoonWaxingCrescentIconProps = {
  className?: string
  dataTestId?: string
}

export function MoonWaxingCrescentIcon({ className, dataTestId }: MoonWaxingCrescentIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'moon-waxing-crescent-icon'}>
    	<circle cx="32" cy="32" r="17.5" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" strokeDasharray="1.96 5.89"/>
    	<path d="M39.12,16a18.38,18.38,0,0,0-2.38-.86l.08.06h0C48.36,27.3,39.45,47.3,22.75,46.82l-.1,0A18.21,18.21,0,0,0,24.88,48,17.5,17.5,0,1,0,39.12,16Z" fill="none" stroke="#72b9d5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/>
    </svg>
  )
}
