import { ReactElement } from 'react'
type MoonFirstQuarterIconProps = {
  className?: string
  dataTestId?: string
}

export function MoonFirstQuarterIcon({ className, dataTestId }: MoonFirstQuarterIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'moon-first-quarter-icon'}>
    	<circle cx="32" cy="32" r="17.5" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" strokeDasharray="1.96 5.89"/>
    	<path d="M38.8,15.87a17.48,17.48,0,0,0-7.12-1.58,17.37,17.37,0,0,1-13,29.32,13.42,13.42,0,0,0,5.93,4.23A17.68,17.68,0,0,0,48,39.12,17.68,17.68,0,0,0,38.8,15.87Z" fill="none" stroke="#72b9d5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/>
    </svg>
  )
}
