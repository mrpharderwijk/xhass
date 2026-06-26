import { ReactElement } from 'react'
type MoonWaningCrescentIconProps = {
  className?: string
  dataTestId?: string
}

export function MoonWaningCrescentIcon({ className, dataTestId }: MoonWaningCrescentIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'moon-waning-crescent-icon'}>
    	<circle cx="32" cy="32" r="17.5" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" strokeDasharray="1.96 5.89"/>
    	<path d="M27.18,15.21h0l.08-.06a18.38,18.38,0,0,0-2.38.86A17.5,17.5,0,1,0,39.12,48a18.21,18.21,0,0,0,2.23-1.19l-.1,0C24.55,47.3,15.64,27.3,27.18,15.21Z" fill="none" stroke="#72b9d5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/>
    </svg>
  )
}
